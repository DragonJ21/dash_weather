'use client';

import React, { useEffect, useRef, useState } from 'react';
import { WeatherCondition } from '@/types/weather.types';
import styles from './ElementOverlay.module.css';

interface ElementOverlayProps {
    condition: WeatherCondition;
    children: React.ReactNode;
    className?: string;
}

interface Droplet {
    id: number;
    left: number;
    size: number;
    delay: number;
}

interface GrassBlade {
    id: number;
    left: number;
    size: number;
    delay: number;
    rotation: number;
}

export default function ElementOverlay({ condition, children, className = '' }: ElementOverlayProps) {
    const [droplets, setDroplets] = useState<Droplet[]>([]);
    const [grassBlades, setGrassBlades] = useState<GrassBlade[]>([]);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const isRainy = condition === WeatherCondition.RAIN || condition === WeatherCondition.THUNDERSTORM;
        const isWindy = condition === WeatherCondition.WINDY;

        if (isRainy) {
            // Generate random water droplets for top edge
            const numDroplets = Math.floor(Math.random() * 5) + 4; // 4-8 droplets
            const newDroplets: Droplet[] = [];
            
            for (let i = 0; i < numDroplets; i++) {
                newDroplets.push({
                    id: i,
                    left: Math.random() * 90 + 5, // 5% to 95% from left
                    size: Math.random() * 8 + 6, // 6-14px
                    delay: Math.random() * 3, // Random delay for animation
                });
            }
            setDroplets(newDroplets);
            setGrassBlades([]);
        } else if (isWindy) {
            // Generate subtle grass blades for bottom edge
            const numBlades = Math.floor(Math.random() * 3) + 2; // 2-4 blades (subtle)
            const newBlades: GrassBlade[] = [];
            
            for (let i = 0; i < numBlades; i++) {
                newBlades.push({
                    id: i,
                    left: Math.random() * 80 + 10, // 10% to 90% from left
                    size: Math.random() * 10 + 12, // 12-22px
                    delay: Math.random() * 2,
                    rotation: Math.random() * 30 - 15, // -15 to 15 degrees
                });
            }
            setGrassBlades(newBlades);
            setDroplets([]);
        } else {
            setDroplets([]);
            setGrassBlades([]);
        }
    }, [condition]);

    const isRainy = condition === WeatherCondition.RAIN || condition === WeatherCondition.THUNDERSTORM;
    const isWindy = condition === WeatherCondition.WINDY;

    return (
        <div ref={containerRef} className={`${styles.overlayContainer} ${className}`}>
            {children}
            
            {/* Rain droplets on top edge */}
            {isRainy && (
                <div className={styles.dropletsContainer}>
                    {droplets.map((droplet) => (
                        <div
                            key={droplet.id}
                            className={styles.droplet}
                            style={{
                                left: `${droplet.left}%`,
                                width: `${droplet.size}px`,
                                height: `${droplet.size * 1.2}px`,
                                animationDelay: `${droplet.delay}s`,
                            }}
                        >
                            <div className={styles.dropletInner} />
                        </div>
                    ))}
                </div>
            )}

            {/* Grass blades on bottom edge */}
            {isWindy && (
                <div className={styles.grassContainer}>
                    {grassBlades.map((blade) => (
                        <div
                            key={blade.id}
                            className={styles.grassBlade}
                            style={{
                                left: `${blade.left}%`,
                                height: `${blade.size}px`,
                                animationDelay: `${blade.delay}s`,
                                transform: `rotate(${blade.rotation}deg)`,
                            }}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
