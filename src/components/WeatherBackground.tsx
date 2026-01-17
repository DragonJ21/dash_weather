'use client';

import React, { useEffect, useRef } from 'react';
import { WeatherCondition } from '@/types/weather.types';
import styles from './WeatherBackground.module.css';

interface WeatherBackgroundProps {
    condition: WeatherCondition;
}

export default function WeatherBackground({ condition }: WeatherBackgroundProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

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

        // Particle class for rain, snow, and leaves
        class Particle {
            x: number;
            y: number;
            speed: number;
            size: number;
            opacity: number;
            drift: number;

            constructor() {
                const width = canvas?.width || window.innerWidth;
                const height = canvas?.height || window.innerHeight;

                this.x = Math.random() * width;
                this.y = Math.random() * height - height;
                this.speed = Math.random() * 3 + 2;
                this.size = Math.random() * 3 + 1;
                this.opacity = Math.random() * 0.5 + 0.3;
                this.drift = Math.random() * 2 - 1;
            }

            update() {
                this.y += this.speed;
                this.x += this.drift;

                const height = canvas?.height || window.innerHeight;
                const width = canvas?.width || window.innerWidth;

                if (this.y > height) {
                    this.y = -10;
                    this.x = Math.random() * width;
                }
            }

            draw(ctx: CanvasRenderingContext2D, type: 'rain' | 'snow' | 'leaf') {
                ctx.save();
                ctx.globalAlpha = this.opacity;

                if (type === 'rain') {
                    ctx.strokeStyle = '#a0d8ff';
                    ctx.lineWidth = this.size;
                    ctx.beginPath();
                    ctx.moveTo(this.x, this.y);
                    ctx.lineTo(this.x, this.y + 10);
                    ctx.stroke();
                } else if (type === 'snow') {
                    ctx.fillStyle = '#ffffff';
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                    ctx.fill();
                } else if (type === 'leaf') {
                    ctx.fillStyle = '#8b4513';
                    ctx.beginPath();
                    ctx.ellipse(this.x, this.y, this.size * 2, this.size, Math.PI / 4, 0, Math.PI * 2);
                    ctx.fill();
                }

                ctx.restore();
            }
        }

        // Initialize particles based on weather condition
        const initParticles = () => {
            particles.length = 0;
            let count = 0;

            if (condition === WeatherCondition.RAIN || condition === WeatherCondition.THUNDERSTORM) {
                count = 150;
            } else if (condition === WeatherCondition.SNOW) {
                count = 100;
            } else if (condition === WeatherCondition.WINDY) {
                count = 50;
            }

            for (let i = 0; i < count; i++) {
                particles.push(new Particle());
            }
        };

        // Animation loop
        const animate = () => {
            const width = canvas?.width || window.innerWidth;
            const height = canvas?.height || window.innerHeight;
            ctx.clearRect(0, 0, width, height);

            if (condition === WeatherCondition.RAIN || condition === WeatherCondition.THUNDERSTORM) {
                particles.forEach((particle) => {
                    particle.update();
                    particle.draw(ctx, 'rain');
                });
            } else if (condition === WeatherCondition.SNOW) {
                particles.forEach((particle) => {
                    particle.update();
                    particle.draw(ctx, 'snow');
                });
            } else if (condition === WeatherCondition.WINDY) {
                particles.forEach((particle) => {
                    particle.update();
                    particle.draw(ctx, 'leaf');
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
        <div className={styles.background}>
            <canvas ref={canvasRef} className={styles.canvas} />

            {/* CSS-based backgrounds for other conditions */}
            {condition === WeatherCondition.CLEAR && (
                <div className={styles.sunny}>
                    <div className={styles.sun}></div>
                </div>
            )}

            {condition === WeatherCondition.PARTLY_CLOUDY && (
                <div className={styles.partlyCloudy}>
                    <div className={styles.sun}></div>
                    <div className={styles.clouds}>
                        <div className={styles.cloud}></div>
                        <div className={styles.cloud}></div>
                    </div>
                </div>
            )}

            {condition === WeatherCondition.CLOUDY && (
                <div className={styles.cloudy}>
                    <div className={styles.cloud}></div>
                    <div className={styles.cloud}></div>
                    <div className={styles.cloud}></div>
                </div>
            )}

            {condition === WeatherCondition.THUNDERSTORM && (
                <div className={styles.thunderstorm}>
                    <div className={styles.lightning}></div>
                </div>
            )}
        </div>
    );
}
