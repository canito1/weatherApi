import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

@Injectable({ providedIn: 'root' })
export class WeatherService {
  private baseUrl = environment.weatherApiBaseUrl;

  constructor(private http: HttpClient) {}

  /**
   * Obtiene el clima actual de una ciudad.
   * WeatherAPI requiere la API Key como query param `key` según su documentación,
   * por eso la incluimos en los params. Creamos un objeto HttpHeaders por requisito
   * pero la API Key se envía por query string.
   */
  getCurrentWeather(city: string): Observable<any> {
    const headers = new HttpHeaders({ 'Accept': 'application/json' });
    const params = new HttpParams()
      .set('key', environment.weatherApiKey)
      .set('q', city)
      .set('aqi', 'no');

    return this.http.get<any>(`${this.baseUrl}/current.json`, { headers, params });
  }
}
