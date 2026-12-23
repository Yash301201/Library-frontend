import { createSlice } from "@reduxjs/toolkit";

function readFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem("favorites") || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

const favoritesSlice = createSlice({
  name: "favorites",

  initialState: readFavorites(),

  reducers: {

    addFavorite: (state, action) => {

      const exists = state.find(
        book => book.id === action.payload.id
      );

      if (!exists) {
        state.push(action.payload);
      }

    },

    removeFavorite: (state, action) => {

      return state.filter(
        book => book.id !== action.payload
      );

    }

  }
});

export const {
  addFavorite,
  removeFavorite
} = favoritesSlice.actions;

export default favoritesSlice.reducer;