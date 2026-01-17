import {
    WeatherData,
    CurrentWeather,
    DailyForecast,
    Location,
    WeatherCondition,
} from '@/types/weather.types';

export class WeatherService {
    private static readonly BASE_URL = 'https://api.open-meteo.com/v1/forecast';

    /**
     * Map WMO weather codes to our WeatherCondition enum
     * https://open-meteo.com/en/docs
     */
    private static mapWeatherCode(code: number, windSpeed: number): WeatherCondition {
        // Clear sky
        if (code === 0) return WeatherCondition.CLEAR;

        // Partly cloudy
        if (code === 1 || code === 2) return WeatherCondition.PARTLY_CLOUDY;

        // Cloudy
        if (code === 3) return WeatherCondition.CLOUDY;

        // Fog
        if (code >= 45 && code <= 48) return WeatherCondition.CLOUDY;

        // Drizzle
        if (code >= 51 && code <= 57) return WeatherCondition.RAIN;

        // Rain
        if (code >= 61 && code <= 67) return WeatherCondition.RAIN;

        // Snow
        if (code >= 71 && code <= 77) return WeatherCondition.SNOW;
        if (code === 85 || code === 86) return WeatherCondition.SNOW;

        // Rain showers
        if (code >= 80 && code <= 82) return WeatherCondition.RAIN;

        // Thunderstorm
        if (code >= 95 && code <= 99) return WeatherCondition.THUNDERSTORM;

        // Check for windy conditions
        if (windSpeed > 30) return WeatherCondition.WINDY;

        return WeatherCondition.CLEAR;
    }

    /**
     * Get weather description from WMO code
     */
    private static getWeatherDescription(code: number): string {
        const descriptions: { [key: number]: string } = {
            0: 'Clear sky',
            1: 'Mainly clear',
            2: 'Partly cloudy',
            3: 'Overcast',
            45: 'Foggy',
            48: 'Depositing rime fog',
            51: 'Light drizzle',
            53: 'Moderate drizzle',
            55: 'Dense drizzle',
            61: 'Slight rain',
            63: 'Moderate rain',
            65: 'Heavy rain',
            71: 'Slight snow',
            73: 'Moderate snow',
            75: 'Heavy snow',
            80: 'Slight rain showers',
            81: 'Moderate rain showers',
            82: 'Violent rain showers',
            85: 'Slight snow showers',
            86: 'Heavy snow showers',
            95: 'Thunderstorm',
            96: 'Thunderstorm with slight hail',
            99: 'Thunderstorm with heavy hail',
        };
        return descriptions[code] || 'Unknown';
    }

    /**
     * Fetch weather data from Open-Meteo API
     */
    static async getWeatherData(
        location: Location,
        forecastDays: number = 16
    ): Promise<WeatherData> {
        const params = new URLSearchParams({
            latitude: location.latitude.toString(),
            longitude: location.longitude.toString(),
            current: [
                'temperature_2m',
                'apparent_temperature',
                'relative_humidity_2m',
                'weather_code',
                'wind_speed_10m',
                'wind_direction_10m',
            ].join(','),
            daily: [
                'weather_code',
                'temperature_2m_max',
                'temperature_2m_min',
                'precipitation_probability_max',
                'wind_speed_10m_max',
            ].join(','),
            timezone: 'auto',
            forecast_days: forecastDays.toString(),
        });

        const url = `${this.BASE_URL}?${params.toString()}`;

        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`Weather API error: ${response.statusText}`);
            }

            const data = await response.json();
            return this.parseWeatherData(data, location);
        } catch (error) {
            console.error('Failed to fetch weather data:', error);
            throw error;
        }
    }

    /**
     * Parse Open-Meteo API response into our WeatherData format
     */
    private static parseWeatherData(apiData: any, location: Location): WeatherData {
        const current: CurrentWeather = {
            temperature: Math.round(apiData.current.temperature_2m),
            feelsLike: Math.round(apiData.current.apparent_temperature),
            humidity: apiData.current.relative_humidity_2m,
            windSpeed: Math.round(apiData.current.wind_speed_10m),
            windDirection: apiData.current.wind_direction_10m,
            condition: this.mapWeatherCode(
                apiData.current.weather_code,
                apiData.current.wind_speed_10m
            ),
            description: this.getWeatherDescription(apiData.current.weather_code),
            icon: this.getWeatherIcon(apiData.current.weather_code),
            timestamp: new Date(apiData.current.time),
        };

        const daily: DailyForecast[] = apiData.daily.time.map((date: string, index: number) => ({
            date: new Date(date),
            tempMax: Math.round(apiData.daily.temperature_2m_max[index]),
            tempMin: Math.round(apiData.daily.temperature_2m_min[index]),
            condition: this.mapWeatherCode(
                apiData.daily.weather_code[index],
                apiData.daily.wind_speed_10m_max[index]
            ),
            description: this.getWeatherDescription(apiData.daily.weather_code[index]),
            icon: this.getWeatherIcon(apiData.daily.weather_code[index]),
            precipitationProbability: apiData.daily.precipitation_probability_max[index] || 0,
            windSpeed: Math.round(apiData.daily.wind_speed_10m_max[index]),
        }));

        return {
            current,
            daily,
            location,
        };
    }

    /**
     * Get weather icon emoji based on weather code
     */
    private static getWeatherIcon(code: number): string {
        if (code === 0) return '☀️';
        if (code === 1 || code === 2) return '⛅';
        if (code === 3) return '☁️';
        if (code >= 45 && code <= 48) return '🌫️';
        if (code >= 51 && code <= 67) return '🌧️';
        if (code >= 71 && code <= 86) return '❄️';
        if (code >= 95 && code <= 99) return '⛈️';
        return '☀️';
    }
}
