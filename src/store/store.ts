import { configureStore } from '@reduxjs/toolkit'
import transactionFilterReducer from './transactionFilterSlice'

export const store = configureStore({
  reducer: {
    transactionFilter: transactionFilterReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch