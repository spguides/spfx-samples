import { WeatherService } from '../services/WeatherService';
import { EchoService } from '../services/EchoService';
import { SecureApiService } from '../services/SecureApiService';

export interface IWeatherForecastProps {
  latitude: number;
  longitude: number;
  weatherService: WeatherService;
  echoService: EchoService;
  secureApi?: SecureApiService;
  secureApiUrl?: string;
}
