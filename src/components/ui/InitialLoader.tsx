'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'motion/react';
import styles from './InitialLoader.module.css';

// ⚠️ evita SSR con Lottie
const Lottie = dynamic(() => import('lottie-react'), { ssr: false });

export default function InitialLoader() {
  const [animationData, setAnimationData] = useState<any>(null);

  // ✅ cargar desde /public correctamente
  useEffect(() => {
    fetch('/lottie/react-icon.json')
      .then(res => res.json())
      .then(data => setAnimationData(data))
      .catch(err => console.error('Error loading lottie:', err));
  }, []);

  if (!animationData) return null;

  return (
    <AnimatePresence>
      <motion.div className={styles.loaderOverlay} initial={{ opacity: 1 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease: 'easeInOut' }}>
        <div className={styles.content}>
          {/* Logo */}
          <motion.div className={styles.logoCircle} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8, ease: 'easeOut' }}>
            <Lottie animationData={animationData} autoPlay loop style={{ width: 200, height: 200 }} />
          </motion.div>

          {/* Texto + barra */}
          <motion.div className={styles.statusBox} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }}>
            <h2 className={styles.title}>Initializing Lab</h2>

            <div className={styles.progressBar}>
              <motion.div
                className={styles.progressFill}
                animate={{ width: ['0%', '100%', '0%'] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            </div>

            <p className={styles.subtitle}>Calibrating Portal Gun...</p>
          </motion.div>
        </div>

        <div className={styles.glow} />
      </motion.div>
    </AnimatePresence>
  );
}
