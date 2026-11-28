import { createSlice } from "@reduxjs/toolkit";

const favoritesSlice = createSlice({
  name: "favorites",

  initialState: JSON.parse(
    localStorage.getItem("favorites") || "[]"
  ),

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