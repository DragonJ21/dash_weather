'use client';

import React, { useEffect, useRef } from 'react';
import { WeatherCondition } from '@/types/weather.types';
import styles from './WeatherBackground.module.css';

interface WeatherBackgroundProps {
    condition: WeatherCondition;
}

export default function WeatherBackground({ condition }: WeatherBackgroundProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // Get weather-specific background class
    const getBackgroundClass = () => {
        switch (condition) {
            case WeatherCondition.RAIN:
                return styles.rainy;
            case WeatherCondition.THUNDERSTORM:
                return styles.thunderstormy;
            case WeatherCondition.SNOW:
                return styles.snowy;
            case WeatherCondition.WINDY:
                return styles.windyBg;
            case WeatherCondition.CLOUDY:
                return styles.cloudy;
            case WeatherCondition.PARTLY_CLOUDY:
                return styles.partlyCloudy;
            case WeatherCondition.CLEAR:
            default:
                return styles.sunny;
        }
    };

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Set canvas size
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        let animationFrameId: number;
        const particles: Particle[] = [];

        // Enhanced Particle class
        class Particle {
            x: number;
            y: number;
            speed: number;
            size: number;
            opacity: number;
            drift: number;
            rotation: number;
            rotationSpeed: number;
            color: string;

            constructor(type: 'rain' | 'snow' | 'leaf') {
                const width = canvas?.width || window.innerWidth;
                const height = canvas?.height || window.innerHeight;

                this.x = Math.random() * width;
                this.y = Math.random() * height - height;
                this.rotation = Math.random() * 360;
                this.rotationSpeed = (Math.random() - 0.5) * 4;

                if (type === 'rain') {
                    this.speed = Math.random() * 8 + 12; // Faster rain
                    this.size = Math.random() * 2 + 1;
                    this.opacity = Math.random() * 0.4 + 0.4;
                    this.drift = Math.random() * 1 - 0.5;
                    this.color = `rgba(180, 220, 255, ${this.opacity})`;
                } else if (type === 'snow') {
                    this.speed = Math.random() * 2 + 1;
                    this.size = Math.random() * 4 + 2;
                    this.opacity = Math.random() * 0.6 + 0.4;
                    this.drift = Math.random() * 2 - 1;
                    this.color = '#ffffff';
                } else {
                    // Leaf/grass for wind
                    this.speed = Math.random() * 3 + 2;
                    this.size = Math.random() * 6 + 4;
                    this.opacity = Math.random() * 0.6 + 0.4;
                    this.drift = Math.random() * 6 + 4; // Strong horizontal movement
                    const colors = ['#228B22', '#32CD32', '#8B4513', '#DAA520', '#9ACD32'];
                    this.color = colors[Math.floor(Math.random() * colors.length)];
                }
            }

            update() {
                this.y += this.speed;
                this.x += this.drift;
                this.rotation += this.rotationSpeed;

                const height = canvas?.height || window.innerHeight;
                const width = canvas?.width || window.innerWidth;

                if (this.y > height) {
                    this.y = -20;
                    this.x = Math.random() * width;
                }
                if (this.x > width) {
                    this.x = -10;
                }
                if (this.x < -10) {
                    this.x = width + 10;
                }
            }

            draw(ctx: CanvasRenderingContext2D, type: 'rain' | 'snow' | 'leaf') {
                ctx.save();
                ctx.globalAlpha = this.opacity;

                if (type === 'rain') {
                    // Enhanced rain drop with gradient
                    const gradient = ctx.createLinearGradient(this.x, this.y, this.x, this.y + 15);
                    gradient.addColorStop(0, 'rgba(180, 220, 255, 0)');
                    gradient.addColorStop(0.3, this.color);
                    gradient.addColorStop(1, 'rgba(180, 220, 255, 0.2)');

                    ctx.strokeStyle = gradient;
                    ctx.lineWidth = this.size;
                    ctx.lineCap = 'round';
                    ctx.beginPath();
                    ctx.moveTo(this.x, this.y);
                    ctx.lineTo(this.x + this.drift, this.y + 15);
                    ctx.stroke();
                } else if (type === 'snow') {
                    // Snowflake with slight glow
                    ctx.shadowBlur = 10;
                    ctx.shadowColor = 'rgba(255, 255, 255, 0.5)';
                    ctx.fillStyle = this.color;
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                    ctx.fill();
                } else if (type === 'leaf') {
                    // Rotating leaf/grass blade
                    ctx.translate(this.x, this.y);
                    ctx.rotate((this.rotation * Math.PI) / 180);
                    ctx.fillStyle = this.color;
                    ctx.beginPath();
                    ctx.ellipse(0, 0, this.size, this.size / 3, 0, 0, Math.PI * 2);
                    ctx.fill();
                }

                ctx.restore();
            }
        }

        // Initialize particles based on weather condition
        const initParticles = () => {
            particles.length = 0;
            let count = 0;

            if (condition === WeatherCondition.RAIN) {
                count = 200; // More rain
            } else if (condition === WeatherCondition.THUNDERSTORM) {
                count = 300; // Heavy rain for storms
            } else if (condition === WeatherCondition.SNOW) {
                count = 120;
            } else if (condition === WeatherCondition.WINDY) {
                count = 40; // Subtle leaves
            }

            const type = condition === WeatherCondition.SNOW ? 'snow' :
                condition === WeatherCondition.WINDY ? 'leaf' : 'rain';

            for (let i = 0; i < count; i++) {
                particles.push(new Particle(type));
            }
        };

        // Animation loop
        const animate = () => {
            const width = canvas?.width || window.innerWidth;
            const height = canvas?.height || window.innerHeight;
            ctx.clearRect(0, 0, width, height);

            const type = condition === WeatherCondition.SNOW ? 'snow' :
                condition === WeatherCondition.WINDY ? 'leaf' : 'rain';

            if (condition === WeatherCondition.RAIN || condition === WeatherCondition.THUNDERSTORM ||
                condition === WeatherCondition.SNOW || condition === WeatherCondition.WINDY) {
                particles.forEach((particle) => {
                    particle.update();
                    particle.draw(ctx, type);
                });
            }

            animationFrameId = requestAnimationFrame(animate);
        };

        initParticles();
        animate();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            cancelAnimationFrame(animationFrameId);
        };
    }, [condition]);

    return (
        <div className={`${styles.background} ${getBackgroundClass()}`}>
            <canvas ref={canvasRef} className={styles.canvas} />

            {/* CSS-based backgrounds for other conditions */}
            {condition === WeatherCondition.CLEAR && (
                <div className={styles.sunnyEffects}>
                    <div className={styles.sun}></div>
                    <div className={styles.sunRays}></div>
                </div>
            )}

            {condition === WeatherCondition.PARTLY_CLOUDY && (
                <div className={styles.partlyCloudyEffects}>
                    <div className={styles.sun}></div>
                    <div className={styles.clouds}>
                        <div className={styles.cloud}></div>
                        <div className={styles.cloud}></div>
                    </div>
                </div>
            )}

            {condition === WeatherCondition.CLOUDY && (
                <div className={styles.cloudyEffects}>
                    <div className={styles.cloud}></div>
                    <div className={styles.cloud}></div>
                    <div className={styles.cloud}></div>
                </div>
            )}

            {condition === WeatherCondition.THUNDERSTORM && (
                <div className={styles.thunderstormEffects}>
                    <div className={styles.lightning}></div>
                    <div className={styles.lightningBolt}></div>
                </div>
            )}
        </div>
    );
}

