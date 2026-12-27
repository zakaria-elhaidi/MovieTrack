import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
};

const watchedSlice = createSlice({
  name: 'watched',
  initialState,
  reducers: {
    addToWatched: (state, action) => {
      const movie = action.payload;
      const alreadyExists = state.items.some((item) => item.id === movie.id);

      if (!alreadyExists) {
        state.items.push(movie);
      }
    },

    removeFromWatched: (state, action) => {
      const movieId = action.payload;
      state.items = state.items.filter((item) => item.id !== movieId);
    },

    setWatched: (state, action) => {
      state.items = action.payload;
    },
  },
});

export const { addToWatched, removeFromWatched, setWatched } =
  watchedSlice.actions;

export default watchedSlice.reducer;
