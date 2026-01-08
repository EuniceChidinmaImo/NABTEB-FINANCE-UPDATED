import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import httpRequest from "../../utils/httpsRequest";
import { BASE_URL } from "../../../config/root";

const initialState = {
    budgetAllocation: null,
    loading: false,
    error: null,
};

export const fetchBudgetAllocation = createAsyncThunk(
    "budget-allocation/budget-allocation",
    async (arg) => {
      return httpRequest(`${BASE_URL}/api/BudgetAllocation/all-budget-allocations?pageNumber=${arg.pageNumber}&pageSize=${arg.pageLimit}&searchTerm=${arg.searchTerm}`);
    }
);

const budgetAllocationSlice = createSlice({
    name: "budget-allocation",
    initialState,
    extraReducers: (builder) => {
      builder.addCase(fetchBudgetAllocation.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchBudgetAllocation.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.budgetAllocation = payload;
      });
      builder.addCase(fetchBudgetAllocation.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });
    },
  });
  
  export default budgetAllocationSlice.reducer;