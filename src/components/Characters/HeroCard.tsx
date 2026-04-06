'use client';
import React, { useRef } from 'react';
import styles from './HeroCard.module.css';
import Image from 'next/image';
import { Character } from '@/types/character';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { RMFont } from '@/app/fonts';

interface HeroCardProps {
  character: Character | null;
}

export default function HeroCard({ character }: HeroCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  // Motion values for the 3D tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth springs for rotation
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  // Map mouse position to rotation angle (max 15 degrees)
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['15deg', '-15deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-15deg', '15deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Normalized position from -0.5 to 0.5
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  if (!character) {
    return <div className={`${styles.heroCard} items-center justify-center text-gray-400`}>Select a character to view details</div>;
  }

  const isAlive = character.status.toLowerCase() === 'alive';
  const isDead = character.status.toLowerCase() === 'dead';

  return (
    <div className={styles.heroCard}>
      <motion.div ref={ref} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} className={styles.imageWrapper} style={{}}>
        <motion.div>
          <Image src={character.image} alt={character.name} fill priority className={styles.image} />
        </motion.div>
      </motion.div>
      <div className={styles.details}>
        <div className={styles.header}>
          <h2 className={`${styles.name} ${RMFont.className}`}>{character.name}</h2>
          <div className="flex items-center gap-3">
            <div className={`inline-grid *:[grid-area:1/1]`}>
              <div className={`${isAlive ? 'status status-success animate-ping' : isDead ? 'status status-error animate-ping' : 'status status-primary animate-ping'}`}></div>
              <div className={`status status-${isAlive ? 'success' : isDead ? 'error' : 'primary'}`}></div>
            </div>
            <span className={`${styles.statusText} font-extrabold ${isAlive ? 'text-emerald-400' : isDead ? 'text-red-400' : 'text-indigo-400'}`}>
              {isAlive ? 'Live' : isDead ? 'Death' : 'Unknown'}
              <span> | {character.species}</span>
            </span>
          </div>
        </div>

        <div className={styles.attributes}>
          <div className={styles.attr}>
            <span className={styles.attrLabel}>Species / Gender</span>
            <p className={styles.attrValue}>
              {character.species} / {character.gender}
            </p>
          </div>
          <div className={styles.attr}>
            <span className={styles.attrLabel}>Origin</span>
            <p className={styles.attrValue}>{character.origin.name}</p>
          </div>
          <div className={styles.attr}>
            <span className={styles.attrLabel}>Last Known Location</span>
            <p className={styles.attrValue}>{character.location.name}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
