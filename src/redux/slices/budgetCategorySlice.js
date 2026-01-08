import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import httpRequest from "../../utils/httpsRequest";
import { BASE_URL } from "../../../config/root";

const initialState = {
    budget_category: null,
    loading: false,
    error: null,
};

export const fetchBugetCategory = createAsyncThunk(
    "budget-category/budget-category",
    async () => {
      return httpRequest(`${BASE_URL}/api/BudgetItem/get-all-budget-categories`);
    }
);

const budgetCategorySlice = createSlice({
    name: "budget-category",
    initialState,
    extraReducers: (builder) => {
      builder.addCase(fetchBugetCategory.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchBugetCategory.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.budget_category = payload;
      });
      builder.addCase(fetchBugetCategory.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });
    },
  });
  
  export default budgetCategorySlice.reducer;