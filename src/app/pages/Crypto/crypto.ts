import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common'; // NgFor ve CurrencyPipe için
import { HttpClient, HttpClientModule } from '@angular/common/http'; // Backend bağlantısı için
import { Location } from '@angular/common'; // 🚨 Bunu ekle
import { Router } from '@angular/router';

@Component({
  selector: 'app-crypto',
  standalone: true,
  imports: [CommonModule, HttpClientModule], // Hatanın çözüldüğü yer burası
  templateUrl: './crypto.html',
  styleUrls: ['./crypto.css']
})
export class CryptoComponent implements OnInit {
  cryptos: any[] = [];
  private apiUrl = 'http://localhost:8080/api/users/crypto-prices';
  selectedCoin: any = null;

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef, private location: Location, private router: Router)
  { }

  ngOnInit(): void {
    this.getCryptos();
  }

  getCryptos() {
    this.http.get<any[]>(this.apiUrl).subscribe({
      next: (data) => {
        this.cryptos = data;
        console.log('Veriler geldi:', data);
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Hata oluştu:', err);
      }
    });
  }
  openDetail(coin: any) {
  // Tıklayınca doğrudan yeni URL'e yönlendirir
  this.router.navigate(['/crypto', coin.coinId.toLowerCase()]);
}

  // 🚨 MODALI KAPATAN METOT:
  closeDetail() {
    this.selectedCoin = null;
    this.location.go('/crypto');
  }
}