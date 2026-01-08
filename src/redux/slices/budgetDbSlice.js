import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import httpRequest from "../../utils/httpsRequest";
import { BASE_URL } from "../../../config/root";

const initialState = {
    budget_category_chart: null,
    budget_type_chart: null,
    loading: false,
    error: null,
};

export const fetchBudgetCategory = createAsyncThunk(
    "budget-summary/budget-summary",
    async () => {
      return httpRequest(`${BASE_URL}/api/BudgetDashboard/budget-category-chart`);
    }
);

export const fetchABudgetType = createAsyncThunk(
    "budget-type/budget-type",
    async () => {
      return httpRequest(`${BASE_URL}/api/BudgetDashboard/budget-type-chart`);
    }
);

const budgetDashboardSlice = createSlice({
    name: "budget-summary",
    initialState,
    extraReducers: (builder) => {
      builder.addCase(fetchBudgetCategory.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchBudgetCategory.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.budget_category_chart = payload;
      });
      builder.addCase(fetchBudgetCategory.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });

      //BUDGET ALLOCATION
      builder.addCase(fetchABudgetType.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchABudgetType.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.budget_type_chart = payload;
      });
      builder.addCase(fetchABudgetType.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });
    },
  });
  
  export default budgetDashboardSlice.reducer;