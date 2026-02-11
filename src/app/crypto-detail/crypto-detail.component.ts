import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'; // 🚨 Router eklendi
import { CommonModule } from '@angular/common';
import { CryptoService } from '../services/crypto.service';

@Component({
  selector: 'app-crypto-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './crypto-detail.component.html',
  styleUrls: ['./crypto-detail.component.css']
})
export class CryptoDetailComponent implements OnInit {
  coin: any;

  constructor(
    private route: ActivatedRoute,
    private router: Router, // 🚨 Router'ı constructor'a ekledik
    private cryptoService: CryptoService
  ) {}

  ngOnInit() {
    const coinId = this.route.snapshot.paramMap.get('id');
    if (coinId) {
      this.loadCoinDetails(coinId);
    }
  }

  // 🚨 HATAYI ÇÖZEN METOT:
  goBack() {
    this.router.navigate(['/crypto']); // Seni tekrar listeye gönderir
  }

  loadCoinDetails(id: string) {
    this.cryptoService.getCoinById(id).subscribe({
      next: (data: any) => {
        this.coin = data;
      },

      error: (err: any) => {
        console.error("Hata:", err);
      }
    });
  }
}