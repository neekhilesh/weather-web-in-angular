import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './weather.html',
  styleUrl: './weather.css'
})
export class Weather {
  city: string = '';
  weatherData: any = null;
  forecastData: any[] = [];
  apiKey: string = 'e401126c29c301f68f145e88ea4710fa';

  constructor(private http: HttpClient) {}

  getWeather() {
    if (!this.city) return;

    // Current weather
    this.http.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${this.city}&appid=${this.apiKey}&units=metric`
    ).subscribe({
      next: (data) => this.weatherData = data,
      error: () => alert('City not found!')
    });

    // Forecast weather
    this.http.get<any>(
      `https://api.openweathermap.org/data/2.5/forecast?q=${this.city}&appid=${this.apiKey}&units=metric`
    ).subscribe({
      next: (data) => {
        // Group forecast by day (pick midday forecast for simplicity)
        const daily: any = {};
        data.list.forEach((item: any) => {
          const date = item.dt_txt.split(' ')[0];
          if (!daily[date] && item.dt_txt.includes('12:00:00')) {
            daily[date] = item;
          }
        });
        this.forecastData = Object.values(daily);
      }
    });
  }
}
