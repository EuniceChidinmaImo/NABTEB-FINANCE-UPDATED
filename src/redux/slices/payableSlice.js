import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import httpRequest from "../../utils/httpsRequest";
import { BASE_URL } from "../../../config/root";

const initialState = {
    payable: null,
    dashboard: null,
    process_end_of_month: null,
    expense_code: null,
    loading: false,
    error: null,
};

export const fetchPayable = createAsyncThunk(
    "payable/payable",
    async (arg) => {
      return httpRequest(`${BASE_URL}/api/Payable/month-payables?year=${arg.year}&vouchingType=${arg.type}`);
    }
);
export const fetchPayableById = createAsyncThunk(
    "payable-id/payable-id",
    async (arg) => {
      return httpRequest(`${BASE_URL}/api/Payable/month-payables?year=${arg}`);
    }
);
export const generateProcessEndOfMonth = createAsyncThunk(
    "end-of-month/end-of-month",
    async () => {
      return httpRequest(`${BASE_URL}/api/Payable/process-end-of-month`);
    }
);

export const fetchExpenditureDashboard = createAsyncThunk(
  "expenditures-db/expenditures-db",
  async () => {
    return httpRequest(`${BASE_URL}/api/Payable/dashboard`);
  }
);

export const fetchExpenseCodeChart = createAsyncThunk(
  "expenditures-code/expenditures-code",
  async (arg) => {
    return httpRequest(`${BASE_URL}/api/Payable/expense-code-chart?year=${arg.year}&month=${arg.month}`);
  }
);

const paybleSlice = createSlice({
    name: "payable",
    initialState,
    extraReducers: (builder) => {
      builder.addCase(fetchPayable.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchPayable.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.payable = payload;
      });
      builder.addCase(fetchPayable.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });

      //PROCESS END OF MONTH
      builder.addCase(generateProcessEndOfMonth.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(generateProcessEndOfMonth.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.process_end_of_month = payload;
      });
      builder.addCase(generateProcessEndOfMonth.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });

      //DASHBOARD
      builder.addCase(fetchExpenditureDashboard.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchExpenditureDashboard.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.dashboard = payload;
      });
      builder.addCase(fetchExpenditureDashboard.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });

      //EXPENSE CODE CHART
      builder.addCase(fetchExpenseCodeChart.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchExpenseCodeChart.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.expense_code = payload;
      });
      builder.addCase(fetchExpenseCodeChart.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });
    },
  });
  
  export default paybleSlice.reducer;