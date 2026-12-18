import { configureStore } from '@reduxjs/toolkit'
import likedReducer from './likedSlice.js'
import darkModeReducer from './darkModeSlice.js'
import playerReducer from './playerSlice.js'
import songApi from './songapi.js'

export const store = configureStore({
  reducer: {
    liked: likedReducer,
    darkMode: darkModeReducer,
    player: playerReducer,
    [songApi.reducerPath]: songApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(songApi.middleware),
})
