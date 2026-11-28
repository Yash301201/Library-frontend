
import { configureStore } from "@reduxjs/toolkit";

import favoritesReducer from "../features/favoritesSlice";

export const store = configureStore({
  reducer: {
    favorites: favoritesReducer
  }
});

// Save favorites when Redux state changes
store.subscribe(() => {
  localStorage.setItem(
    "favorites",
    JSON.stringify(store.getState().favorites)
  );
});
