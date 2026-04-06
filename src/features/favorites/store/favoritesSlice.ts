import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Character } from '@/types/character';

export interface FavoritesState {
  items: Character[];
  status: 'idle' | 'loading' | 'failed';
  error: string | null;
}

const initialState: FavoritesState = {
  items: [],
  status: 'idle',
  error: null,
};

export const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    // Actions triggered by the UI to start a saga
    fetchFavoritesRequest: (state) => {
      state.status = 'loading';
      state.error = null;
    },
    addFavoriteRequest: (state, _action: PayloadAction<Character>) => {
      state.status = 'loading';
    },
    removeFavoriteRequest: (state, _action: PayloadAction<number | string>) => {
      state.status = 'loading';
    },

    // Actions triggered by the Saga upon success/failure
    fetchFavoritesSuccess: (state, action: PayloadAction<Character[]>) => {
      state.status = 'idle';
      state.items = action.payload;
    },
    addFavoriteSuccess: (state, action: PayloadAction<Character>) => {
      state.status = 'idle';
      state.items.push(action.payload);
    },
    removeFavoriteSuccess: (state, action: PayloadAction<number | string>) => {
      state.status = 'idle';
      state.items = state.items.filter((item) => item.id.toString() !== action.payload.toString());
    },
    favoritesFailure: (state, action: PayloadAction<string>) => {
      state.status = 'failed';
      state.error = action.payload;
    },
  },
});

export const { 
  fetchFavoritesRequest, 
  addFavoriteRequest, 
  removeFavoriteRequest,
  fetchFavoritesSuccess,
  addFavoriteSuccess,
  removeFavoriteSuccess,
  favoritesFailure
} = favoritesSlice.actions;

export const selectFavoritesItems = (state: any) => state.favorites.items;

export default favoritesSlice.reducer;
