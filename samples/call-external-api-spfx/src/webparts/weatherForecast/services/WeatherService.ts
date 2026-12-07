import { HttpClient, IHttpClientOptions } from '@microsoft/sp-http';
import { IForecast, IForecastResponse, IPointResponse } from '../models/IWeather';
import { readJson } from './readJson';

export class WeatherService {
  private readonly http: HttpClient;
  private readonly baseUrl: string;
  private readonly options: IHttpClientOptions = {
    headers: { Accept: 'application/geo+json' }
  };

  constructor(http: HttpClient, baseUrl: string) {
    this.http = http;
    this.baseUrl = baseUrl.replace(/\/+$/, '');
  }

  public async getForecast(latitude: number, longitude: number): Promise<IForecast> {
    // 1st call: which forecast office and grid cover this point?
    const pointUrl = `${this.baseUrl}/points/${latitude.toFixed(4)},${longitude.toFixed(4)}`;
    const pointResponse = await this.http.get(pointUrl, HttpClient.configurations.v1, this.options);
    const point = await readJson<IPointResponse>(pointResponse);

    // 2nd call: the forecast URL that the first response gave us
    const forecastResponse = await this.http.get(point.properties.forecast, HttpClient.configurations.v1, this.options);
    const forecast = await readJson<IForecastResponse>(forecastResponse);

    const place = point.properties.relativeLocation.properties;
    return {
      city: place.city,
      state: place.state,
      updated: forecast.properties.updateTime,
      periods: forecast.properties.periods.slice(0, 6)
    };
  }
}
