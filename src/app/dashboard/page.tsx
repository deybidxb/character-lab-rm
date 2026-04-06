'use client';
import React, { useEffect, useState } from 'react';

import styles from '../page.module.css';
import Header from '@/components/Header/Header';
import HeroCard from '@/components/Characters/HeroCard';
import CharacterCard from '@/components/Characters/CharacterCard';
import FavoritesDropdown from '@/components/Favorites/FavoritesDropdown';
import SkeletonHero from '@/components/ui/SkeletonHero';
import SkeletonCard from '@/components/ui/SkeletonCard';
import InitialLoader from '@/components/ui/InitialLoader';

import { useAppDispatch } from '@/store/hooks';
import { fetchFavoritesRequest } from '@/features/favorites/store/favoritesSlice';
import { Character } from '@/types/character';
import { motion, AnimatePresence } from 'motion/react';

export default function Dashboard() {
  const dispatch = useAppDispatch();
  
  const [characters, setCharacters] = useState<Character[]>([]);
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [isFavsOpen, setIsFavsOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isInitialRender, setIsInitialRender] = useState(true);
  
  // Pagination and filtering
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [status, setStatus] = useState('');
  const [gender, setGender] = useState('');
  
  useEffect(() => {
    dispatch(fetchFavoritesRequest());
  }, [dispatch]);

  const loadCharacters = async (pageNum: number, query: string, stat: string, gend: string) => {
    setLoading(true);
    try {
      const resp = await fetch(`/api/characters?page=${pageNum}&name=${query}&status=${stat}&gender=${gend}`);
      const data = await resp.json();
      
      if (resp.ok && data.results) {
        setCharacters(data.results as Character[]);
        setTotalPages(data.info?.pages || 1);
        if (data.results.length > 0 && pageNum === 1 && !query && !stat && !gend) {
          setSelectedCharacter(data.results[0] as Character);
        }
      } else {
        setCharacters([]);
        setTotalPages(1);
      }
    } catch (error) {
      console.error('Failure fetching characters', error);
      setCharacters([]);
    } finally {
      setLoading(false);
      // Wait slightly on first load so animation shines.
      setTimeout(() => setIsInitialRender(false), 500);
    }
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setPage(1);
      loadCharacters(1, searchQuery, status, gender);
    }, 500);
    return () => clearTimeout(timeoutId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery, status, gender]);

  useEffect(() => {
    if (page > 1 || (searchQuery === '' && status === '' && gender === '')) {
       loadCharacters(page, searchQuery, status, gender);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  const handleSearchChange = (val: string) => setSearchQuery(val);
  const handleStatusChange = (val: string) => setStatus(val);
  const handleGenderChange = (val: string) => setGender(val);
  const handleToggleFavs = () => setIsFavsOpen((prev) => !prev);
  const handleSelectCharacter = (char: Character) => setSelectedCharacter(char);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {isInitialRender && <InitialLoader key="loader" />}
      </AnimatePresence>
      
      <div className={styles.mainLayout}>
      <Header 
        onSearchChange={handleSearchChange} 
        onStatusChange={handleStatusChange}
        onGenderChange={handleGenderChange}
        onToggleFavs={handleToggleFavs} 
        isFavsOpen={isFavsOpen} 
      />
      <FavoritesDropdown isOpen={isFavsOpen} onClose={() => setIsFavsOpen(false)} />
      
      <main className={styles.content}>
        <div className={styles.heroSection}>
          {loading && !selectedCharacter ? (
             <SkeletonHero />
          ) : (
             <HeroCard character={selectedCharacter} />
          )}
        </div>
        
        <div className={styles.gridSection}>
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div 
                key="skeleton"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className={styles.grid}
              >
                {Array.from({ length: 9 }).map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </motion.div>
            ) : characters.length === 0 ? (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className={styles.error}
              >
                No characters found.
              </motion.div>
            ) : (
              <motion.div key="grid">
                <motion.div 
                  className={styles.grid}
                  variants={containerVariants}
                  initial="hidden"
                  animate="show"
                >
                  {characters.map((char) => (
                    <motion.div key={char.id} variants={itemVariants}>
                      <CharacterCard 
                        character={char} 
                        onClick={handleSelectCharacter} 
                      />
                    </motion.div>
                  ))}
                </motion.div>
                <div className={styles.pagination}>
                  <motion.button 
                    whileTap={{ scale: 0.9 }}
                    className={styles.pageBtn} 
                    disabled={page <= 1} 
                    onClick={() => setPage((p) => p - 1)}
                  >
                    &lt;
                  </motion.button>
                  <motion.button 
                    whileTap={{ scale: 0.9 }}
                    className={styles.pageBtn} 
                    disabled={page >= totalPages} 
                    onClick={() => setPage((p) => p + 1)}
                  >
                    &gt;
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
    </>
  );
}
