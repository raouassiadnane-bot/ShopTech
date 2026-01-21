import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:4000/sales";

export const fetchSales = createAsyncThunk(
  "sales/fetchSales",
  async () => {
    const res = await axios.get(API_URL);
    return res.data;
  }
);

const salesSlice = createSlice({
  name: "sales",
  initialState: {
    items: [],
    status: "idle",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSales.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchSales.fulfilled, (state, action) => {
        state.items = action.payload;
        state.status = "succeeded";
      })
      .addCase(fetchSales.rejected, (state) => {
        state.status = "failed";
      });
  },
});

export default salesSlice.reducer;
