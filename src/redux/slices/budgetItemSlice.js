import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import httpRequest from "../../utils/httpsRequest";
import { BASE_URL } from "../../../config/root";

const initialState = {
  budgetItems: null,
  loading: false,
  error: null,
};

export const fetchAllBugdetItem = createAsyncThunk(
  "all-budget-item /all-budget-item",
  async () => {
    return httpRequest(`${BASE_URL}/api/BudgetItem/get-all-budget-item-types`);
  }
);

const budgetItemsSlice = createSlice({
  name: "all-budget-item",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchAllBugdetItem.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(fetchAllBugdetItem.fulfilled, (state, { payload }) => {
      state.loading = false;
      state.budgetItems = payload;
    });
    builder.addCase(fetchAllBugdetItem.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload?.message;
    });
  },
});

export default budgetItemsSlice.reducer;
