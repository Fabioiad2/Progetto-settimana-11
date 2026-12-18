import { createSlice } from '@reduxjs/toolkit'

const recentSlice = createSlice({
  name: 'recent',
  initialState: [],
  reducers: {
    addRecent: (state, action) => {
      const filtered = state.filter((s) => s.id !== action.payload.id)
      return [action.payload, ...filtered].slice(0, 10)
    },
  },
})

export const { addRecent } = recentSlice.actions
export default recentSlice.reducer
