'use client';

import React, { useState, useEffect } from 'react';
import { WeatherCondition } from '@/types/weather.types';
import styles from './HydrationPrompt.module.css';

interface HydrationPromptProps {
    temperature: number;
    condition: WeatherCondition;
}

const HYDRATION_DISMISSED_KEY = 'hydration_prompt_dismissed';
const DISMISS_DURATION = 4 * 60 * 60 * 1000; // 4 hours in milliseconds

export default function HydrationPrompt({ temperature, condition }: HydrationPromptProps) {
    const [isVisible, setIsVisible] = useState(false);
    const [isExiting, setIsExiting] = useState(false);

    useEffect(() => {
        // Check if conditions warrant showing the prompt
        const isSunny = condition === WeatherCondition.CLEAR || condition === WeatherCondition.PARTLY_CLOUDY;
        const isWarm = temperature > 22;

        if (!isSunny || !isWarm) {
            setIsVisible(false);
            return;
        }

        // Check if previously dismissed
        const dismissedTime = localStorage.getItem(HYDRATION_DISMISSED_KEY);
        if (dismissedTime) {
            const timeSinceDismissal = Date.now() - parseInt(dismissedTime, 10);
            if (timeSinceDismissal < DISMISS_DURATION) {
                setIsVisible(false);
                return;
            }
        }

        // Show the prompt
        setIsVisible(true);
    }, [temperature, condition]);

    const handleDismiss = () => {
        setIsExiting(true);
        localStorage.setItem(HYDRATION_DISMISSED_KEY, Date.now().toString());

        // Wait for exit animation
        setTimeout(() => {
            setIsVisible(false);
            setIsExiting(false);
        }, 300);
    };

    if (!isVisible) {
        return null;
    }

    return (
        <div className={`${styles.promptContainer} ${isExiting ? styles.exiting : ''}`}>
            <div className={styles.promptCard}>
                <div className={styles.iconContainer}>
                    <div className={styles.waterDrop}>
                        <span className={styles.dropletEmoji}>💧</span>
                    </div>
                    <div className={styles.ripple}></div>
                    <div className={styles.ripple} style={{ animationDelay: '0.5s' }}></div>
                </div>

                <div className={styles.content}>
                    <h3 className={styles.title}>Stay Hydrated!</h3>
                    <p className={styles.message}>
                        It&apos;s {temperature}°C and sunny outside.
                        Remember to drink plenty of water! 🌞
                    </p>
                </div>

                <button
                    className={styles.dismissBtn}
                    onClick={handleDismiss}
                    aria-label="Dismiss hydration reminder"
                >
                    <span>Got it!</span>
                    <span className={styles.checkmark}>✓</span>
                </button>
            </div>
        </div>
    );
}
