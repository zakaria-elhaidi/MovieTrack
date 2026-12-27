import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
};

const watchlistSlice = createSlice({
  name: 'watchlist',
  initialState,
  reducers: {
    addToWatchlist: (state, action) => {
      const movie = action.payload;
      const alreadyExists = state.items.some((item) => item.id === movie.id);

      if (!alreadyExists) {
        state.items.push(movie);
      }
    },

    removeFromWatchlist: (state, action) => {
      const movieId = action.payload;
      state.items = state.items.filter((item) => item.id !== movieId);
    },

    setWatchlist: (state, action) => {
      state.items = action.payload;
    },
  },
});

export const { addToWatchlist, removeFromWatchlist, setWatchlist } =
  watchlistSlice.actions;

export default watchlistSlice.reducer;
