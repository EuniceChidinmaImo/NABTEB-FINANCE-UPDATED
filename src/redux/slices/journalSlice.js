import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import httpRequest from "../../utils/httpsRequest";
import { BASE_URL } from "../../../config/root";

const initialState = {
  journal: null,
  journalVoucher: null,
  currentMonth: null,
  loading: false,
  error: null,
};

export const fetchJournal = createAsyncThunk(
  "revenue-journal/revenue-journal",
  async (arg) => {
    return httpRequest(`${BASE_URL}/api/Payment/get-previous-monthly-journals?startDate=${arg.startDate}&endDate=${arg.endDate}&revenueSource=${arg.revenueSource}&revenueCode=${arg.revenueCode}`);
  }
);

export const fetchCurrentMonthJournal = createAsyncThunk(
  "current-month-journal/current-month-journal",
  async (arg) => {
    return httpRequest(
      `${BASE_URL}/api/Payment/get-current-month-journal?description=${arg.description}&date=${arg.startDate}&revenueSource=${arg.sourceName}&revenueCode=${arg.sourceCode}`
    );
  }
);

export const fetchJournalVoucher = createAsyncThunk(
  "journal-voucher/journal-voucher",
  async () => {
    return httpRequest(`${BASE_URL}/api/Payable/journal-vouchers`);
  }
);

const revenueJournalSlice = createSlice({
  name: "revenue-journal",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchJournal.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(fetchJournal.fulfilled, (state, { payload }) => {
      state.loading = false;
      state.journal = payload;
    });
    builder.addCase(fetchJournal.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload?.message;
    });

    //JOURNAL VOUCHER
    builder.addCase(fetchJournalVoucher.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(fetchJournalVoucher.fulfilled, (state, { payload }) => {
      state.loading = false;
      state.journalVoucher = payload;
    });
    builder.addCase(fetchJournalVoucher.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload?.message;
    });

    //CURRENT MONTH JOURNAL
    builder.addCase(fetchCurrentMonthJournal.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(
      fetchCurrentMonthJournal.fulfilled,
      (state, { payload }) => {
        state.loading = false;
        state.currentMonth = payload;
      }
    );
    builder.addCase(fetchCurrentMonthJournal.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload?.message;
    });
  },
});

export default revenueJournalSlice.reducer;
