import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import httpRequest from "../../utils/httpsRequest";
import { BASE_URL } from "../../../config/root";

const initialState = {
    expensesType: null,
    accountType: null,
    loading: false,
    error: null,
};

export const fetchAllExpensesType = createAsyncThunk(
    "expenses-type/expenses-type",
    async () => {
      return httpRequest(`${BASE_URL}/api/Expenditure/get-all-expense-type`);
    }
);

export const fetchAllAccountType = createAsyncThunk(
    "account-type/account-type",
    async () => {
      return httpRequest(`${BASE_URL}/api/Expenditure/get-all-account-types`);
    }
);

const expenseTypeSlice = createSlice({
    name: "expenses",
    initialState,
    extraReducers: (builder) => {
      builder.addCase(fetchAllExpensesType.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchAllExpensesType.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.expensesType = payload;
      });
      builder.addCase(fetchAllExpensesType.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });

      //ACCOUNT TYPE
      builder.addCase(fetchAllAccountType.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchAllAccountType.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.accountType = payload;
      });
      builder.addCase(fetchAllAccountType.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });
    },
  });
  
  export default expenseTypeSlice.reducer;