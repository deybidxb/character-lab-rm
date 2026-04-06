import React from 'react';
import styles from './Skeleton.module.css';

export default function SkeletonHero() {
  return (
    <div className={`${styles.skeleton} ${styles.skeletonHero}`} aria-hidden="true" />
  );
}
