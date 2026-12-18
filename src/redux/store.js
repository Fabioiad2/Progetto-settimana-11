import { configureStore } from '@reduxjs/toolkit'
import likedReducer from './likedSlice.js'
import darkModeReducer from './darkModeSlice.js'

export const store = configureStore({
  reducer: {
    liked: likedReducer,
    darkMode: darkModeReducer,
  },
})