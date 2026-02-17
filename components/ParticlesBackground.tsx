import React, { useState, useEffect } from 'react';
import styles from './ParticlesBackground.module.css';

interface Particle {
    id: number;
    size: number;
    x: string;
    y: string;
    duration: number;
    delay: number;
    color: string;
}

const ParticlesBackground: React.FC = () => {
    const [particles, setParticles] = useState<Particle[]>([]);

    useEffect(() => {
        const colors = ['#f97316', '#ec4899', '#ffffff']; // Orange, Pink, White
        const isMobile = window.innerWidth < 768;
        const particleCount = isMobile ? 15 : 40;

        const newParticles = [...Array(particleCount)].map((_, i) => ({
            id: i,
            size: Math.random() * 3 + 1,
            x: `${Math.random() * 100}%`,
            y: `${Math.random() * 100}%`,
            duration: Math.random() * 15 + 10,
            delay: Math.random() * -20, // Negative delay to start mid-animation
            color: colors[Math.floor(Math.random() * colors.length)],
        }));
        setParticles(newParticles);
    }, []);

    return (
        <div className={styles.bgContainer}>
            {/* Ambient Glowing Orbs */}
            <div className={`${styles.orb} ${styles.orb1}`} />
            <div className={`${styles.orb} ${styles.orb2}`} />

            {/* Floating particles */}
            {particles.map((p) => (
                <div
                    key={p.id}
                    className={styles.particle}
                    style={{
                        left: p.x,
                        top: p.y,
                        width: `${p.size}px`,
                        height: `${p.size}px`,
                        backgroundColor: p.color,
                        boxShadow: `0 0 10px ${p.color}80`,
                        animationDuration: `${p.duration}s`,
                        animationDelay: `${p.delay}s`,
                    }}
                />
            ))}

            {/* Grain texture overlay */}
            <div className={styles.noise} />
        </div>
    );
};

export default ParticlesBackground;
