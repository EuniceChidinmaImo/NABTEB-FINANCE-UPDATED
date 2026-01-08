import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import httpRequest from "../../utils/httpsRequest";
import { BASE_URL } from "../../../config/root";

const initialState = {
    budgets: null,
    loading: false,
    error: null,
};

export const fetchAllBugdets = createAsyncThunk(
    "all-budget/all-budget",
    async (arg) => {
      return httpRequest(`${BASE_URL}/api/BudgetItem/get-all-budget?pageNumber=${arg.pageNumber}&pageSize=${arg.pageLimit}&searchTerm=${arg.searchTerm}`);
    }
);

const budgetSlice = createSlice({
    name: "all-budget",
    initialState,
    extraReducers: (builder) => {
      builder.addCase(fetchAllBugdets.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchAllBugdets.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.budgets = payload;
      });
      builder.addCase(fetchAllBugdets.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });
    },
  });
  
  export default budgetSlice.reducer;