'use client';

import React from 'react';
import { CurrentWeather, Location, WeatherCondition } from '@/types/weather.types';
import ElementOverlay from './ElementOverlay';
import styles from './WeatherCard.module.css';

interface WeatherCardProps {
    weather: CurrentWeather;
    location: Location;
    condition: WeatherCondition;
}

export default function WeatherCard({ weather, location, condition }: WeatherCardProps) {
    const getWindDirection = (degrees: number): string => {
        const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
        const index = Math.round(degrees / 45) % 8;
        return directions[index];
    };

    return (
        <ElementOverlay condition={condition} className={styles.overlayWrapper}>
            <div className={styles.card}>
                <div className={styles.header}>
                    <div className={styles.location}>
                        <h2>{location.city || 'Unknown Location'}</h2>
                        {location.country && <p className={styles.country}>{location.country}</p>}
                    </div>
                    <div className={styles.icon}>{weather.icon}</div>
                </div>

                <div className={styles.temperature}>
                    <div className={styles.mainTemp}>{weather.temperature}°</div>
                    <div className={styles.feelsLike}>Feels like {weather.feelsLike}°</div>
                </div>

                <div className={styles.description}>{weather.description}</div>

                <div className={styles.details}>
                    <div className={styles.detailItem}>
                        <div className={styles.detailIcon}>💧</div>
                        <div className={styles.detailContent}>
                            <div className={styles.detailLabel}>Humidity</div>
                            <div className={styles.detailValue}>{weather.humidity}%</div>
                        </div>
                    </div>

                    <div className={styles.detailItem}>
                        <div className={styles.detailIcon}>💨</div>
                        <div className={styles.detailContent}>
                            <div className={styles.detailLabel}>Wind</div>
                            <div className={styles.detailValue}>
                                {weather.windSpeed} km/h {getWindDirection(weather.windDirection)}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </ElementOverlay>
    );
}
