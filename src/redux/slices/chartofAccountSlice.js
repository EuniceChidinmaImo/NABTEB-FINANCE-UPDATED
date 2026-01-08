import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import httpRequest from "../../utils/httpsRequest";
import { BASE_URL } from "../../../config/root";

const initialState = {
    accounts: null,
    accountTypes: null,
    loading: false,
    error: null,
};

export const fetchAllChartAccounts = createAsyncThunk(
    "chart-of-account/chart-of-account",
    async () => {
      return httpRequest(`${BASE_URL}/api/Account/get-all-chart-of-accounts`);
    }

);
export const fetchAllChartAccountTypes = createAsyncThunk(
    "chart-of-account-types/chart-of-account-types",
    async () => {
      return httpRequest(`${BASE_URL}/api/Account/get-all-chart-of-account-types`);
    }
);

const chartofAccountSlice = createSlice({
    name: "chart-of-accounts",
    initialState,
    extraReducers: (builder) => {
      builder.addCase(fetchAllChartAccounts.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchAllChartAccounts.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.accounts = payload;
      });
      builder.addCase(fetchAllChartAccounts.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });

      //    ACCOUNT CHART TYPES
      builder.addCase(fetchAllChartAccountTypes.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchAllChartAccountTypes.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.accountTypes = payload;
      });
      builder.addCase(fetchAllChartAccountTypes.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });
    },
  });
  
  export default chartofAccountSlice.reducer;