import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

type TransactionFilterState = {
  search: string
  status: string
}

const initialState: TransactionFilterState = {
  search: '',
  status: 'All',
}

const transactionFilterSlice = createSlice({
  name: 'transactionFilter',
  initialState,
  reducers: {
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload
    },

    setStatus(state, action: PayloadAction<string>) {
      state.status = action.payload
    },

    resetFilters(state) {
      state.search = ''
      state.status = 'All'
    },
  },
})

export const {
  setSearch,
  setStatus,
  resetFilters,
} = transactionFilterSlice.actions

export default transactionFilterSlice.reducer