import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import httpRequest from "../../utils/httpsRequest";
import { BASE_URL } from "../../../config/root";

const initialState = {
  expenditures: null,
  cashVotebook: null,
  expenditureCashbook: null,
  SubExpenditure: null,
  voucherPerHead:null,
  expenditureSumType: null,
  budgetReport: null,
  loading: false,
  error: null,
};

export const fetchAllExpenditures = createAsyncThunk(
    "all-expenditures/all-expenditures",
    async (arg) => {
      return httpRequest(`${BASE_URL}/api/Expenditure/all-expenditure?type=${arg.type}&search=${arg.search}`);
    }
);
export const fetchCashVotebook = createAsyncThunk(
  "cash-votebook/cash-votebook",
  async () => {
    return httpRequest(`${BASE_URL}/api/CashVoteBook`);
  }
);

export const fetchExpenditureCashbook = createAsyncThunk(
  "exp-cash-book/exp-cash-book",
  async (arg) => {
    return httpRequest(`${BASE_URL}/api/Payable/expenditure-cashbook?year=${arg}`);
  }
);

export const fetchVoucherPerHead = createAsyncThunk(
  "voucher-per-head/voucher-per-head",
  async () => {
    return httpRequest(`${BASE_URL}/vouchers-per-expense-head`);
  }
);

export const fetchExpenditureTypeSum = createAsyncThunk(
  "exp-sum-type/exp-sum-type",
  async () => {
    return httpRequest(`${BASE_URL}/sum-by-expenditure-type`);
  }
);

export const fetchBudgetReport = createAsyncThunk(
  "budget-report/budget-report",
  async () => {
    return httpRequest(`${BASE_URL}/budget-expended-report`);
  }
);

export const fetchSubExpenditureById = createAsyncThunk(
  "fetch/sub-expense-id",
  async (arg) => {
    return httpRequest(`${BASE_URL}/api/Expenditure/sub-expenditure-by-expenditure/${arg}`);
  }
);

const expenditureSlice = createSlice({
    name: "expenditures",
    initialState,
    extraReducers: (builder) => {
      builder.addCase(fetchAllExpenditures.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchAllExpenditures.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.expenditures = payload;
      });
      builder.addCase(fetchAllExpenditures.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });

      //CASH VOTE BOOK
      builder.addCase(fetchCashVotebook.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchCashVotebook.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.cashVotebook = payload;
      });
      builder.addCase(fetchCashVotebook.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });

      //EXPENDITURE CASH BOOK
      builder.addCase(fetchExpenditureCashbook.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchExpenditureCashbook.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.expenditureCashbook = payload;
      });
      builder.addCase(fetchExpenditureCashbook.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });

      //VOUCHER PER HEAD
      builder.addCase(fetchVoucherPerHead.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchVoucherPerHead.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.voucherPerHead = payload;
      });
      builder.addCase(fetchVoucherPerHead.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });

      //VOUCHER PER HEAD
      builder.addCase(fetchExpenditureTypeSum.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchExpenditureTypeSum.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.expenditureSumType = payload;
      });
      builder.addCase(fetchExpenditureTypeSum.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });

      //Expenditure type sum
      builder.addCase(fetchBudgetReport.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchBudgetReport.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.budgetReport = payload;
      });
      builder.addCase(fetchBudgetReport.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });
      //Expenditure SUB BY ID 
      builder.addCase(fetchSubExpenditureById.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchSubExpenditureById.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.SubExpenditure = payload;
      });
      builder.addCase(fetchSubExpenditureById.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });
    },
  });
  
  export default expenditureSlice.reducer;