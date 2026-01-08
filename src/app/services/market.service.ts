
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class MarketService {
  private apiKey = ' IMGA576YUPXSMF7M'; // ← substitui por tua API key real do AlphaVantage
  private baseUrl = 'https://www.alphavantage.co/query';

  constructor(private http: HttpClient) {}

  getMarketQuote(ticker: string): Observable<any> {
    const url = `${this.baseUrl}?function=GLOBAL_QUOTE&symbol=${ticker}&apikey=${this.apiKey}`;
    return this.http.get(url);
  }

  private apiUrl = 'http://localhost:3000/users';

  login(email: string, password: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}?email=${email}&password=${password}`);
  }
}
