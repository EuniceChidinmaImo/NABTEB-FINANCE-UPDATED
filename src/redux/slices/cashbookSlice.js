import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import httpRequest from "../../utils/httpsRequest";
import { BASE_URL } from "../../../config/root";

const initialState = {
  revenueCashbook: null,
  cashbookSummary: null,
  loading: false,
  error: null,
};

export const fetchRevenueCashbook = createAsyncThunk(
    "revenue-cashbook/revenue-cashbook",
    async (arg) => {
      return httpRequest(`${BASE_URL}/api/RevenueCashBook/revenue-cash-books?pageNumber=${arg.pageNumber}&pageSize=${arg.pageLimit}&startDate=${arg.startDate}&endDate=${arg.endDate}&rrr=${arg.filterByRRR}&status=${arg.status}`);
    }
);

export const fetchCashbookSummary = createAsyncThunk(
    "fetch/cashbook-summary",
    async (arg) => {
      return httpRequest(`${BASE_URL}/api/Payable/cashbook-expense-summary?startDate=${arg.startDate}&endDate=${arg.endDate}`);
    }
);

const revenueCashbookSlice = createSlice({
    name: "revenue-cashbook",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
      builder.addCase(fetchRevenueCashbook.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchRevenueCashbook.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.revenueCashbook = payload;
      });
      builder.addCase(fetchRevenueCashbook.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });

      //cashbook summary
      builder.addCase(fetchCashbookSummary.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchCashbookSummary.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.cashbookSummary = payload;
      });
      builder.addCase(fetchCashbookSummary.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });
    },
  });
  
  export default revenueCashbookSlice.reducer;