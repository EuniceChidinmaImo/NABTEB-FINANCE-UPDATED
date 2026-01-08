import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import httpRequest from "../../utils/httpsRequest";
import { BASE_URL } from "../../../config/root";

const initialState = {
    expense_amount: null,
    loading: false,
    error: null,
};

export const fetchExpenseAmount = createAsyncThunk(
    "expense-amount/expense-amount",
    async () => {
      return httpRequest(`${BASE_URL}/api/Expenditure/all-expense-amount`);
    }
);

const expenseAmountSlice = createSlice({
    name: "expense-amount",
    initialState,
    extraReducers: (builder) => {
      builder.addCase(fetchExpenseAmount.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchExpenseAmount.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.expense_amount = payload;
      });
      builder.addCase(fetchExpenseAmount.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });
    },
  });
  
  export default expenseAmountSlice.reducer;