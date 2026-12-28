import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import watchlistReducer from './watchlistSlice';
import watchedReducer from './watchedSlice';

const rootReducer = combineReducers({
  watchlist: watchlistReducer,
  watched: watchedReducer,
});

export function createUserStore(uid) {
  const reducer = persistReducer({ key: `lists_${uid}`, storage: AsyncStorage }, rootReducer);
  const store = configureStore({
    reducer,
    middleware: (getDefault) =>
      getDefault({
        serializableCheck: { ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER] },
      }),
  });
  return { store, persistor: persistStore(store) };
}