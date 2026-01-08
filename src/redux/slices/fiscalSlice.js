import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import httpRequest from "../../utils/httpsRequest";
import { BASE_URL } from "../../../config/root";

const initialState = {
    fiscalExpense: null,
    fiscalRevenue: null,
    consolidateReport: null,
    creditorDaybook:null,
    trialBalance: null,
    finaceReport: null,
    fixedAssetRegister: null,
    loading: false,
    error: null,
};

export const fetchAllFiscalExpenses = createAsyncThunk(
    "expenses-fiscal/expenses-fiscal",
    async (arg) => {
      return httpRequest(`${BASE_URL}/api/FinancialReporting/expenses/${arg}`);
    }
);

export const fetchAllFiscalRevenue = createAsyncThunk(
    "revenue-fiscal/renenue-fiscal",
    async (arg) => {
      return httpRequest(`${BASE_URL}/api/FinancialReporting/revenue/${arg}`);
    }
);

export const fetchConsolidatedReport = createAsyncThunk(
    "consolidated-fiscal/consolidated-fiscal",
    async (arg) => {
      return httpRequest(`${BASE_URL}/api/FinancialReporting/consolidated-report/${arg.year}/${arg.month}`);
    }
);

export const fetchCreditorDayBook = createAsyncThunk(
    "creditor-daybook/creditor-daybook",
    async (arg) => {
      return httpRequest(`${BASE_URL}/api/FinancialReporting/creditor-day-book?startDate=${arg.startDate}&endDate=${arg.endDate}`);
    }
);

export const fetchTrialBalance = createAsyncThunk(
    "trial-balance/trial-balance",
    async (arg) => {
      return httpRequest(`${BASE_URL}/api/FinancialReporting/trial-balance/${arg.year}/${arg.month}`);
    }
);

export const fetchFinanceReport = createAsyncThunk(
    "finance-report/finance-report",
    async (arg) => {
      return httpRequest(`${BASE_URL}/api/FinancialReporting/financial-report/${arg.year}/${arg.month}`);
    }
);

export const fetchFixedAssetRegister = createAsyncThunk(
    "fixed-asset/fixed-asset",
    async (arg) => {
      return httpRequest(`${BASE_URL}/api/FinancialReporting/fixed-asset-register?usefulLifeInYears=${arg.usefulLife}&residualValue=${arg.residualValue}`);
    }
);

const fiscalSlice = createSlice({
    name: "expenses-fiscal",
    initialState,
    extraReducers: (builder) => {
      builder.addCase(fetchAllFiscalExpenses.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchAllFiscalExpenses.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.fiscalExpense = payload;
      });
      builder.addCase(fetchAllFiscalExpenses.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });

      //FISCAL revenue
      builder.addCase(fetchAllFiscalRevenue.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchAllFiscalRevenue.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.fiscalRevenue = payload;
      });
      builder.addCase(fetchAllFiscalRevenue.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });

      //FISCAL CONSOLIDATED
      builder.addCase(fetchConsolidatedReport.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchConsolidatedReport.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.consolidateReport = payload;
      });
      builder.addCase(fetchConsolidatedReport.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });

      //CREDITOR DAYBOOK
      builder.addCase(fetchCreditorDayBook.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchCreditorDayBook.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.creditorDaybook = payload;
      });
      builder.addCase(fetchCreditorDayBook.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });

      //TRIAL BALANCE
      builder.addCase(fetchTrialBalance.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchTrialBalance.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.trialBalance = payload;
      });
      builder.addCase(fetchTrialBalance.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });

      //FINANCE REPORT
      builder.addCase(fetchFinanceReport.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchFinanceReport.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.finaceReport = payload;
      });
      builder.addCase(fetchFinanceReport.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });

      //FIXED ASSET REGISTER
      builder.addCase(fetchFixedAssetRegister.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchFixedAssetRegister.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.fixedAssetRegister = payload;
      });
      builder.addCase(fetchFixedAssetRegister.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });
    },
  });
  
  export default fiscalSlice.reducer;