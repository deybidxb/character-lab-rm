import { call, put, takeEvery, all } from 'redux-saga/effects';
import { PayloadAction } from '@reduxjs/toolkit';
import { Character } from '@/types/character';
import {
  fetchFavoritesRequest,
  fetchFavoritesSuccess,
  addFavoriteRequest,
  addFavoriteSuccess,
  removeFavoriteRequest,
  removeFavoriteSuccess,
  favoritesFailure,
} from '../store/favoritesSlice';
import { toast } from 'sonner';
import { selectFavoritesItems } from '../store/favoritesSlice';
import { select } from 'redux-saga/effects';

const API_URL = '/api/favorites';

function* fetchFavoritesSaga(): Generator<any, any, any> {
  try {
    const response = yield call(fetch, API_URL);
    if (!response.ok) throw new Error('API Faill ');
    const data = yield response.json();
    yield put(fetchFavoritesSuccess(data));
  } catch (error: any) {
    console.warn('peticion rechazada, conectando de nuevo con local storage');
    const local = localStorage.getItem('rf-favs');
    const data = local ? JSON.parse(local) : [];
    yield put(fetchFavoritesSuccess(data));
    toast.success('Cargando favoritos locales', {
      position: 'bottom-right',
      className: 'alert alert-success',
    });
  }
}

function* addFavoriteSaga(action: PayloadAction<Character>): Generator<any, any, any> {
  try {
    const currentFavorites: any = yield select(selectFavoritesItems);
    const isDuplicate = currentFavorites.some((fav: Character) => fav.id.toString() === action.payload.id.toString());

    if (isDuplicate) {
      toast.warning(`${action.payload.name} ya se encuentra en favoritos!`, {
        position: 'bottom-right',
        className: 'alert alert-warning',
      });
      return;
    }

    const payload = { ...action.payload, id: action.payload.id.toString() };

    try {
      const response = yield call(fetch, API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error('Backend failed');
      const data = yield response.json();
      yield put(addFavoriteSuccess(data));
      toast.success(`${action.payload.name} agregado a favoritos!`, {
        position: 'bottom-right',
        className: 'alert alert-success w-full',
      });
    } catch (e) {
      // Fallback
      const newItems = [...currentFavorites, payload];
      localStorage.setItem('rf-favs', JSON.stringify(newItems));
      yield put(addFavoriteSuccess(payload));
      toast.success(`${action.payload.name} agregado a favoritos locales (offline)`, {
        position: 'bottom-right',
        className: 'alert alert-success w-full',
      });
    }
  } catch (error: any) {
    yield put(favoritesFailure(error.message));
    toast.error(`error al agregar a favoritos: ${error.message}`, {
      position: 'bottom-right',
      className: 'alert alert-error',
    });
  }
}

function* removeFavoriteSaga(action: PayloadAction<number | string>): Generator<any, any, any> {
  try {
    try {
      const response = yield call(fetch, `${API_URL}/${action.payload}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Delete failed');
      yield put(removeFavoriteSuccess(action.payload));
      toast.error('Personaje eliminado de favoritos', {
        position: 'bottom-right',
        className: 'alert alert-error',
      });
    } catch (e) {
      // Fallback
      const currentFavorites: any = yield select(selectFavoritesItems);
      const filtered = currentFavorites.filter((fav: any) => fav.id.toString() !== action.payload.toString());
      localStorage.setItem('rf-favs', JSON.stringify(filtered));
      yield put(removeFavoriteSuccess(action.payload));
      toast.error('Eliminado de favoritos', {
        position: 'bottom-right',
        className: 'alert alert-error',
      });
    }
  } catch (error: any) {
    yield put(favoritesFailure(error.message));
    toast.error(`Error al remover de favoritos: ${error.message}`, {
      position: 'bottom-right',
      className: 'alert alert-error',
    });
  }
}

export function* favoritesSaga() {
  yield takeEvery(fetchFavoritesRequest.type, fetchFavoritesSaga);
  yield takeEvery(addFavoriteRequest.type, addFavoriteSaga);
  yield takeEvery(removeFavoriteRequest.type, removeFavoriteSaga);
}
