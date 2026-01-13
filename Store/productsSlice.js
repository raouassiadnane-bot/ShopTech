import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// ✅ Thunk to fetch products
export const fetchProducts = createAsyncThunk('products/fetch', async () => {
  const res = await axios.get('https://6965fdf6f6de16bde44bc131.mockapi.io/products');
  return res.data;
});

// ✅ Thunk to add product
export const addProduct = createAsyncThunk('products/add', async (product) => {
  const res = await axios.post('https://6965fdf6f6de16bde44bc131.mockapi.io/products', product);
  return res.data;
});

const productsSlice = createSlice({
  name: 'products',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetchProducts
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      // addProduct
      .addCase(addProduct.fulfilled, (state, action) => {
        state.items.push(action.payload); // ✅ add new product to state
      });
  },
});

export default productsSlice.reducer;
