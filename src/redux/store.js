import { configureStore } from '@reduxjs/toolkit'
import likedReducer from './likedSlice.js'
import recentReducer from './recentSlice.js'
import darkModeReducer from './darkModeSlice.js'
import playerReducer from './playerSlice.js'
import songApi from './songapi.js'

const loadArray = (key) => {
  try {
    const raw = localStorage.getItem(key)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

const loadState = () => ({
  liked: loadArray('liked'),
  recent: loadArray('recent'),
})

const saveKey = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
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

let prevLiked = store.getState().liked
let prevRecent = store.getState().recent

store.subscribe(() => {
  const { liked, recent } = store.getState()
  if (liked !== prevLiked) {
    prevLiked = liked
    saveKey('liked', liked)
  }
  if (recent !== prevRecent) {
    prevRecent = recent
    saveKey('recent', recent)
  }
})
