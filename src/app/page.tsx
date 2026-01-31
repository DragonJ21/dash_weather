'use client';

import React, { useEffect, useState } from 'react';
import { WeatherData } from '@/types/weather.types';
import { LocationService } from '@/services/locationService';
import { WeatherService } from '@/services/weatherService';
import LoadingSpinner from '@/components/LoadingSpinner';
import WeatherBackground from '@/components/WeatherBackground';
import WeatherCard from '@/components/WeatherCard';
import ForecastCalendar from '@/components/ForecastCalendar';
import HydrationPrompt from '@/components/HydrationPrompt';
import styles from './page.module.css';

export default function Home() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchWeatherData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Get user's location
        const location = await LocationService.getCurrentLocation();

        // Fetch weather data for 16 days (Open-Meteo free tier limit)
        const data = await WeatherService.getWeatherData(location, 16);

        setWeatherData(data);
      } catch (err) {
        console.error('Error fetching weather data:', err);
        setError('Failed to load weather data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchWeatherData();
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error || !weatherData) {
    return (
      <div className={styles.error}>
        <div className={styles.errorCard}>
          <h2>⚠️ Error</h2>
          <p>{error || 'Unable to load weather data'}</p>
          <button
            className={styles.retryBtn}
            onClick={() => window.location.reload()}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <WeatherBackground condition={weatherData.current.condition} />

      <main className={styles.main}>
        <div className={styles.container}>
          <header className={styles.header}>
            <h1 className={styles.title}>Weather Dashboard</h1>
            <p className={styles.subtitle}>
              Real-time weather forecast with dynamic backgrounds
            </p>
          </header>

          <WeatherCard
            weather={weatherData.current}
            location={weatherData.location}
            condition={weatherData.current.condition}
          />

          <ForecastCalendar
            forecasts={weatherData.daily}
            currentCondition={weatherData.current.condition}
          />

          <footer className={styles.footer}>
            <p>Powered by Open-Meteo API</p>
            <p className={styles.lastUpdate}>
              Last updated: {new Date(weatherData.current.timestamp).toLocaleTimeString()}
            </p>
          </footer>
        </div>
      </main>

      {/* Hydration reminder for hot sunny days */}
      <HydrationPrompt
        temperature={weatherData.current.temperature}
        condition={weatherData.current.condition}
      />
    </>
  );
}
