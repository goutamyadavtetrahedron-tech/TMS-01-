// lib/store/store.ts
import { configureStore, combineReducers } from '@reduxjs/toolkit';
import blogReducer from './blogSlice';

const rootReducer = combineReducers({
  blogs: blogReducer,
  // Add other slices here as needed
});

export const store = configureStore({
  reducer: rootReducer,
  devTools: process.env.NODE_ENV !== 'production',
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
