import { createSlice } from '@reduxjs/toolkit'

const getInitialDarkMode = () => {
  try {
    const saved = localStorage.getItem('darkMode')
    return saved !== null ? JSON.parse(saved) : true
  } catch {
    return true
  }
}

const darkModeSlice = createSlice({
  name: 'darkMode',
  initialState: getInitialDarkMode(),
  reducers: {
    toggleDarkMode: (state) => !state,
  },
})

export const { toggleDarkMode } = darkModeSlice.actions
export default darkModeSlice.reducer
