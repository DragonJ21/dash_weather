export enum WeatherCondition {
  CLEAR = 'clear',
  CLOUDY = 'cloudy',
  RAIN = 'rain',
  SNOW = 'snow',
  THUNDERSTORM = 'thunderstorm',
  WINDY = 'windy',
  PARTLY_CLOUDY = 'partly_cloudy',
}

export interface Location {
  latitude: number;
  longitude: number;
  city?: string;
  country?: string;
}

export interface CurrentWeather {
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  windDirection: number;
  condition: WeatherCondition;
  description: string;
  icon: string;
  timestamp: Date;
}

export interface DailyForecast {
  date: Date;
  tempMax: number;
  tempMin: number;
  condition: WeatherCondition;
  description: string;
  icon: string;
  precipitationProbability: number;
  windSpeed: number;
}

export interface WeatherData {
  current: CurrentWeather;
  daily: DailyForecast[];
  location: Location;
}

export type ForecastDays = 7 | 14 | 16;
