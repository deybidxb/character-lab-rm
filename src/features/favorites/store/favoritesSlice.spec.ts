import reducer, { addFavoriteSuccess, removeFavoriteSuccess } from './favoritesSlice';
import type { FavoritesState } from './favoritesSlice';
import { Character } from '@/types/character';

const mockCharacter: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth (C-137)', url: '' },
  location: { name: 'Citadel of Ricks', url: '' },
  image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
  episode: [],
  url: '',
  created: ''
};

describe('favoritesSlice', () => {
  const initialState: FavoritesState = {
    items: [],
    status: 'idle',
    error: null,
  };

  it('should return the initial state', () => {
    expect(reducer(undefined, { type: 'unknown' })).toEqual(initialState);
  });

  it('should handle adding a favorite in success state', () => {
    const action = { type: addFavoriteSuccess.type, payload: mockCharacter };
    const state = reducer(initialState, action);
    expect(state.items).toHaveLength(1);
    expect(state.items[0]).toEqual(mockCharacter);
  });

  it('should handle removing a favorite in success state', () => {
    const stateWithItem: FavoritesState = {
      items: [mockCharacter],
      status: 'idle',
      error: null
    };
    const action = { type: removeFavoriteSuccess.type, payload: 1 };
    const nextState = reducer(stateWithItem, action);
    expect(nextState.items).toHaveLength(0);
  });
});
