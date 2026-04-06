'use client';
import React from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import styles from './InitialLoader.module.css';

export default function InitialLoader() {
  const iconVariants = {
    initial: { pathLength: 0, opacity: 0 },
    animate: { 
      pathLength: 1, 
      opacity: 1,
      transition: { 
        duration: 2, 
        repeat: Infinity, 
        ease: "easeInOut",
        repeatType: "reverse" as const
      }
    }
  };

  return (
    <motion.div 
      className={styles.loaderOverlay}
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <div className={styles.content}>
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={styles.logoCircle}
        >
          <svg width="120" height="120" viewBox="0 0 100 100" className={styles.rings}>
            <motion.circle 
              cx="50" cy="50" r="45" 
              stroke="#97ce4c" 
              strokeWidth="1.5" 
              fill="transparent"
              strokeDasharray="0 1"
              variants={iconVariants}
              initial="initial"
              animate="animate"
            />
            <motion.circle 
              cx="50" cy="50" r="35" 
              stroke="rgba(151, 206, 76, 0.4)" 
              strokeWidth="0.5" 
              fill="transparent"
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
          </svg>
          <div className={styles.centerIcon}>
            <Sparkles size={32} className="text-[#97ce4c]" />
          </div>
        </motion.div>
        
        <motion.div
           initial={{ y: 20, opacity: 0 }}
           animate={{ y: 0, opacity: 1 }}
           transition={{ delay: 0.3, duration: 0.8 }}
           className={styles.statusBox}
        >
          <h2 className={styles.title}>Initializing Lab</h2>
          <div className={styles.progressBar}>
            <motion.div 
              className={styles.progressFill}
              animate={{ width: ["0%", "100%", "0%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
          <p className={styles.subtitle}>Calibrating Portal Gun...</p>
        </motion.div>
      </div>
      
      <div className={styles.glow} />
    </motion.div>
  );
}
