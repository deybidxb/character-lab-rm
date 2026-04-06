'use client';
import React from 'react';
import styles from './Header.module.css';
import { Search } from 'lucide-react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { RMFont } from '@/app/fonts';
import { BsHeartFill } from 'react-icons/bs';

interface HeaderProps {
  onSearchChange: (value: string) => void;
  onStatusChange: (status: string) => void;
  onGenderChange: (gender: string) => void;
  onToggleFavs: () => void;
  isFavsOpen: boolean;
}

export default function Header({ onSearchChange, onStatusChange, onGenderChange, onToggleFavs, isFavsOpen }: HeaderProps) {
  return (
    <header className={`${styles.headerContainer}  `}>
      <div className={`${styles.logo}`}>
        <Image src="/images/character_lab_logo.png" width={100} height={100} alt="Character Lab Logo App" />
      </div>
      <div className={styles.controls}>
        <div className={styles.searchBar}>
          <Search className={styles.searchIcon} size={18} />
          <input type="text" className={styles.searchInput} placeholder="Find your character..." onChange={e => onSearchChange(e.target.value)} />
        </div>

        <div className={styles.filters}>
          <select className={'select'} onChange={e => onStatusChange(e.target.value)}>
            <option value="">All Status</option>
            <option value="Alive">Alive</option>
            <option value="Dead">Dead</option>
            <option value="unknown">Unknown Status</option>
          </select>

          <select className={'select'} onChange={e => onGenderChange(e.target.value)}>
            <option value="">All Genders</option>
            <option value="Female">Female</option>
            <option value="Male">Male</option>
            <option value="Genderless">Genderless</option>
            <option value="unknown">Unknown Gender</option>
          </select>
        </div>

        <motion.button whileTap={{ scale: 0.95 }} className={`${styles.favButton} ${isFavsOpen ? styles.favButtonActive : ''} flex gap-2 items-center`} onClick={onToggleFavs}>
          <BsHeartFill size={'1rem'} /> Favoritos
        </motion.button>
      </div>
    </header>
  );
}
