'use client';

import React, { useState } from 'react';
import { DailyForecast, ForecastDays, WeatherCondition } from '@/types/weather.types';
import ElementOverlay from './ElementOverlay';
import styles from './ForecastCalendar.module.css';

interface ForecastCalendarProps {
    forecasts: DailyForecast[];
    currentCondition: WeatherCondition;
}

export default function ForecastCalendar({ forecasts, currentCondition }: ForecastCalendarProps) {
    const [selectedDays, setSelectedDays] = useState<ForecastDays>(7);

    const displayedForecasts = forecasts.slice(0, selectedDays);

    const formatDate = (date: Date): string => {
        const options: Intl.DateTimeFormatOptions = {
            weekday: 'short',
            month: 'short',
            day: 'numeric'
        };
        return date.toLocaleDateString('en-US', options);
    };

    const getDayName = (date: Date): string => {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        if (date.toDateString() === today.toDateString()) return 'Today';
        if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow';

        return date.toLocaleDateString('en-US', { weekday: 'long' });
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h3>Forecast</h3>
                <div className={styles.btnGroup}>
                    <button
                        className={`${styles.btn} ${selectedDays === 7 ? styles.active : ''}`}
                        onClick={() => setSelectedDays(7)}
                    >
                        7 Days
                    </button>
                    <button
                        className={`${styles.btn} ${selectedDays === 14 ? styles.active : ''}`}
                        onClick={() => setSelectedDays(14)}
                    >
                        14 Days
                    </button>
                    <button
                        className={`${styles.btn} ${selectedDays === 16 ? styles.active : ''}`}
                        onClick={() => setSelectedDays(16)}
                    >
                        16 Days
                    </button>
                </div>
            </div>

            <div className={styles.forecastGrid}>
                {displayedForecasts.map((forecast, index) => (
                    <ElementOverlay
                        key={index}
                        condition={currentCondition}
                        className={styles.forecastCardWrapper}
                    >
                        <div className={styles.forecastCard}>
                            <div className={styles.dayName}>{getDayName(forecast.date)}</div>
                            <div className={styles.date}>{formatDate(forecast.date)}</div>
                            <div className={styles.icon}>{forecast.icon}</div>
                            <div className={styles.temps}>
                                <span className={styles.tempMax}>{forecast.tempMax}°</span>
                                <span className={styles.tempMin}>{forecast.tempMin}°</span>
                            </div>
                            <div className={styles.precipitation}>
                                💧 {forecast.precipitationProbability}%
                            </div>
                            <div className={styles.description}>{forecast.description}</div>
                        </div>
                    </ElementOverlay>
                ))}
            </div>
        </div>
    );
}
