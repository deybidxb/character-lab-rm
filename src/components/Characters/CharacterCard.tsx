'use client';
import React from 'react';
import styles from './CharacterCard.module.css';
import Image from 'next/image';
import { Heart } from 'lucide-react';
import { Character } from '@/types/character';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { addFavoriteRequest, removeFavoriteRequest } from '@/features/favorites/store/favoritesSlice';
import { motion } from 'motion/react';

interface CharacterCardProps {
  character: Character;
  onClick: (character: Character) => void;
}

export default function CharacterCard({ character, onClick }: CharacterCardProps) {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector(state => state.favorites.items);
  // Match by name as JSON server might overwrite the ID, and names are unique for this app's context
  const isFavorite = favorites.some((fav: Character) => fav.name === character.name);

  const handleLikeClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isFavorite) {
      // Find the actual record to get the server-generated ID for deletion
      const favRecord = favorites.find((fav: Character) => fav.name === character.name);
      if (favRecord) {
        dispatch(removeFavoriteRequest(favRecord.id));
      }
    } else {
      dispatch(addFavoriteRequest(character));
    }
  };

  return (
    <div className={styles.card} onClick={() => onClick(character)}>
      <Image src={character.image} alt={character.name} fill className={styles.image} sizes="(max-width: 768px) 50vw, 33vw" />
      <div className={styles.overlay}>
        <h3 className={styles.name}>{character.name}</h3>
        <motion.button
          whileTap={{ scale: 0.8 }}
          whileHover={{ scale: 1.1 }}
          className={`${styles.likeBtn} ${isFavorite ? styles.liked : ''}`}
          onClick={handleLikeClick}
          aria-label="Toggle Favorite">
          <Heart size={18} className={styles.icon} fill={isFavorite ? '#42b4ca' : 'none'} color={isFavorite ? '#bfde42' : '#bfde42'} />
        </motion.button>
      </div>
    </div>
  );
}
