import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import httpRequest from "../../utils/httpsRequest";
import { BASE_URL } from "../../../config/root";

const initialState = {
    revenueSource: null,
    activeRevenueSource: null,
    loading: false,
    error: null,
};

export const fetchRevenueSource = createAsyncThunk(
    "revenue-resource/revenue-resource",
    async (arg) => {
      return httpRequest(`${BASE_URL}/api/RevenueSource/get-all-revenuesources?pageNumber=${arg.pageNumber}&pageSize=${arg.pageLimit}&searchTerm=${arg.searchTerms}`);
    }
);

export const fetchActiveRevenueSource = createAsyncThunk(
    "revenue-resource/get-all-revenuesources-budget",
    async () => {
      return httpRequest(`${BASE_URL}/api/RevenueSource/get-all-revenuesources-budget`);
    }
);

const revenueSourceSlice = createSlice({
    name: "revenue-resource",
    initialState,
    extraReducers: (builder) => {
      builder.addCase(fetchRevenueSource.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchRevenueSource.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.revenueSource = payload;
      });
      builder.addCase(fetchRevenueSource.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });

      // active revenue source
      builder.addCase(fetchActiveRevenueSource.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchActiveRevenueSource.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.activeRevenueSource = payload;
      });
      builder.addCase(fetchActiveRevenueSource.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });
    },
  });
  
  export default revenueSourceSlice.reducer;