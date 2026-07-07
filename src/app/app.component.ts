import { Component } from '@angular/core';
import { WeatherService } from './weather.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: []
})
export class AppComponent {
  city = '';
  loading = false;
  error: string | null = null;
  weather: any = null;

  constructor(private weatherService: WeatherService) {}

  search() {
    this.error = null;
    this.weather = null;
    const cityTrim = this.city && this.city.trim();
    if (!cityTrim) {
      this.error = 'Ingresa el nombre de una ciudad.';
      return;
    }

    this.loading = true;
    this.weatherService.getCurrentWeather(cityTrim).subscribe({
      next: (res) => {
        this.weather = res;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error al consultar la API.';
        this.loading = false;
      }
    });
  }
}
