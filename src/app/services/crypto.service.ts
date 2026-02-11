import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CryptoDTO } from '../pages/Crypto/CryptoDTO'; // DTO yolunu kontrol et

@Injectable({
  providedIn: 'root'
})
export class CryptoService { // 🚨 İşte bu 'export' satırı TS2306 hatasını çözer!

  private apiUrl = 'http://localhost:8080/api/crypto'; 

  constructor(private http: HttpClient) { }

  // Tüm listeyi getirir
  getCryptos(): Observable<CryptoDTO[]> {
    return this.http.get<CryptoDTO[]>(`${this.apiUrl}/crypto-prices`);
  }
  
    getCryptoPrices(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/crypto-prices`);
  }

  // 🚨 Detay sayfası için tek bir coini ID ile getirir
  getCoinById(coinId: string): Observable<CryptoDTO> {
    return this.http.get<CryptoDTO>(`${this.apiUrl}/${coinId}`);
  }
}