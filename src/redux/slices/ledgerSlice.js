import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import httpRequest from "../../utils/httpsRequest";
import { BASE_URL } from "../../../config/root";

const initialState = {
  ledger: null,
  loading: false,
  error: null,
};

export const fetchRevenueLedger = createAsyncThunk(
  "revenue-ledger/revenue-ledger",
  async (arg) => {
    return httpRequest(
      `${BASE_URL}/api/Payment/get-ledger-report?date=${arg.date}&revenueSource=${arg.head}&revenueCode=${arg.code}`
    );
  }
);

const revenueLedgerSlice = createSlice({
  name: "revenue-ledger",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchRevenueLedger.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(fetchRevenueLedger.fulfilled, (state, { payload }) => {
      state.loading = false;
      state.ledger = payload;
    });
    builder.addCase(fetchRevenueLedger.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload?.message;
    });
  },
});

export default revenueLedgerSlice.reducer;
