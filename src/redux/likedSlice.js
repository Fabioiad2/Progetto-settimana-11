import { createSlice } from '@reduxjs/toolkit'

const likedSlice = createSlice({
  name: 'liked',
  initialState: [],
  reducers: {
    togglePreferiti: (state, action) => {
  const exist = state.some((s) => s.id === action.payload.id)
  if (exist) {
    return state.filter((s) => s.id !== action.payload.id)
  }
  state.push(action.payload)
  console.log(state);
  
}
  },
})
export const  {togglePreferiti} = likedSlice.actions
export default likedSlice.reducer