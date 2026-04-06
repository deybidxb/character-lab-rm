import React from 'react';
import styles from './Skeleton.module.css';

export default function SkeletonCard() {
  return (
    <div className={`${styles.skeleton} ${styles.skeletonCard}`} aria-hidden="true" />
  );
}
