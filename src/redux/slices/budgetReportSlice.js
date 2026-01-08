import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import httpRequest from "../../utils/httpsRequest";
import { BASE_URL } from "../../../config/root";

const initialState = {
    budgetReport: null,
    loading: false,
    error: null,
};

export const fetchBugdetReport = createAsyncThunk(
    "budget-report/budget-report",
    async (arg) => {
      return httpRequest(`${BASE_URL}/api/BudgetReport/budget-report?filterType=${arg}`);
    }
);

const budgetReportSlice = createSlice({
    name: "budget-report",
    initialState,
    extraReducers: (builder) => {
      builder.addCase(fetchBugdetReport.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchBugdetReport.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.budgetReport = payload;
      });
      builder.addCase(fetchBugdetReport.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });
    },
  });
  
  export default budgetReportSlice.reducer;