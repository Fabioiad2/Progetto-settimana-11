import { configureStore } from '@reduxjs/toolkit'
import likedReducer from './likedSlice.js'
import recentReducer from './recentSlice.js'
import darkModeReducer from './darkModeSlice.js'
import playerReducer from './playerSlice.js'
import songApi from './songapi.js'

const loadState = () => {
  try {
    const liked = localStorage.getItem('liked')
    const recent = localStorage.getItem('recent')
    return {
      liked: liked ? JSON.parse(liked) : [],
      recent: recent ? JSON.parse(recent) : [],
    }
  } catch {
    return undefined
  }
}

const saveState = (state) => {
  try {
    localStorage.setItem('liked', JSON.stringify(state.liked))
    localStorage.setItem('recent', JSON.stringify(state.recent))
  } catch {
    // ignora errori di storage
  }
}

export const store = configureStore({
  reducer: {
    liked: likedReducer,
    recent: recentReducer,
    darkMode: darkModeReducer,
    player: playerReducer,
    [songApi.reducerPath]: songApi.reducer,
  },
  preloadedState: loadState(),
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(songApi.middleware),
})

store.subscribe(() => {
  saveState(store.getState())
})
