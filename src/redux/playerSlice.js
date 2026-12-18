import { createSlice } from '@reduxjs/toolkit'

const playerSlice = createSlice({
  name: 'player',
  initialState: { queue: [], index: 0, isPlaying: false, repeat: false, shuffle: false },
  reducers: {
    playQueue: (state, { payload }) => {
      state.queue = payload.queue
      state.index = payload.index
      state.isPlaying = true
    },
    togglePlay: (state) => {
      if (state.queue.length > 0) state.isPlaying = !state.isPlaying
    },
    next: (state) => {
      if (state.queue.length === 0) return
      if (state.shuffle && state.queue.length > 1) {
        let nextIndex = state.index
        while (nextIndex === state.index) {
          nextIndex = Math.floor(Math.random() * state.queue.length)
        }
        state.index = nextIndex
      } else if (state.index < state.queue.length - 1) {
        state.index += 1
      } else {
        state.isPlaying = false
      }
    },
    prev: (state) => {
      if (state.index > 0) state.index -= 1
    },
    toggleRepeat: (state) => {
      state.repeat = !state.repeat
    },
    toggleShuffle: (state) => {
      state.shuffle = !state.shuffle
    },
  },
})

export const { playQueue, togglePlay, next, prev, toggleRepeat, toggleShuffle } = playerSlice.actions
export default playerSlice.reducer
