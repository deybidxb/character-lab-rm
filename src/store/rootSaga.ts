import { all } from 'redux-saga/effects';
import { favoritesSaga } from '@/features/favorites/saga/favoritesSaga';

export default function* rootSaga() {
  yield all([
    favoritesSaga(),
  ]);
}
