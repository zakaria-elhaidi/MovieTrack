import { configureStore } from '@reduxjs/toolkit';
import watchlistReducer from './watchlistSlice';
import watchedReducer from './watchedSlice';

const store = configureStore({
  reducer: {
    watchlist: watchlistReducer,
    watched: watchedReducer,
  },
});

export default store;
