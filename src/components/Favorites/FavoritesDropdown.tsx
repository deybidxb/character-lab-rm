'use client';
import React from 'react';
import styles from './FavoritesDropdown.module.css';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { removeFavoriteRequest } from '@/features/favorites/store/favoritesSlice';
import { Trash2, Heart, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { Character } from '@/types/character';
import { motion, AnimatePresence } from 'motion/react';

interface FavoritesDropdownProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function FavoritesDropdown({ isOpen, onClose }: FavoritesDropdownProps) {
  const dispatch = useAppDispatch();
  const { items, status } = useAppSelector(state => state.favorites);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        onClose();
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={dropdownRef}
          className={styles.dropdownContainer}
          initial={{ opacity: 0, y: -10, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.98 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          onMouseLeave={onClose}>
          <div className={styles.header}>
            <Heart size={16} fill="currentColor" className="text-[#97ce4c]" />
            <h3 className={styles.title}>Your Favorites</h3>
            <span className={styles.badge}>{items.length}</span>
          </div>

          <div className={styles.scrollArea}>
            {status === 'loading' && items.length === 0 ? (
              <div className={styles.emptyState}>
                <Loader2 className="animate-spin text-[#97ce4c]" size={24} />
                <p>Syncing favorites...</p>
              </div>
            ) : items.length === 0 ? (
              <div className={styles.emptyState}>
                <div className={styles.emptyIcon}>
                  <Heart size={32} className="text-white/10" />
                </div>
                <p>No favorites collected yet.</p>
              </div>
            ) : (
              <div className={styles.list}>
                <AnimatePresence mode="popLayout">
                  {items.map((char: Character) => (
                    <motion.div
                      key={char.id}
                      layout
                      className={styles.item}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.2 }}>
                      <div className={styles.itemInfo}>
                        <div className={styles.avatarWrapper}>
                          <Image src={char.image} alt={char.name} width={44} height={44} className={styles.avatar} />
                        </div>
                        <div className={styles.textInfo}>
                          <span className={styles.name}>{char.name}</span>
                          <span className={styles.species}>{char.species}</span>
                        </div>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1, backgroundColor: 'rgba(255, 0, 0, 0.1)' }}
                        whileTap={{ scale: 0.9 }}
                        className={styles.trashBtn}
                        onClick={() => dispatch(removeFavoriteRequest(char.id))}
                        aria-label={`Eliminado ${char.name} de favoritos`}>
                        <Trash2 size={16} />
                      </motion.button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
