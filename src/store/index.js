import { configureStore } from "@reduxjs/toolkit";
import favoritesReducer from "./slices/favoritesSlice";
import usersSlice from "./slices/usersSlice";
const store = configureStore({
  reducer: {
    favorites: favoritesReducer,
    users: usersSlice,
  },
});

export default store;