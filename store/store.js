import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./productsSlice"; 
// import salesReducer from "./salesSlice"; // comment for now

export const store = configureStore({
  reducer: {
    products: productReducer,
    // sales: salesReducer, // comment for now
  },
});
