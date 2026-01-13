import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './productsSlice';

// ✅ configureStore returns a real Redux store object
export const store = configureStore({
  reducer: {
    products: productsReducer,
  },
});
