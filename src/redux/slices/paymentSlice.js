import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import httpRequest from "../../utils/httpsRequest";
import { BASE_URL } from "../../../config/root";

const initialState = {
  remittaPayment: null,
  markPayment: null,
  loading: false,
  filterLoading: false,
  error: null,
};

export const fetchRemittaPayment = createAsyncThunk(
    "remitta-payment/remitta-payment",
    async (arg) => {
      return httpRequest(`${BASE_URL}/api/Payment/remita-payments?pageNumber=${arg.pageNumber}&pageSize=${arg.pageLimit}&startDate=${arg.startDate}&endDate=${arg.endDate}&revenueSourceName=${arg.sourceName}&rrr=${arg.filterByRRR}&status=${arg.status}`);
    }
);
export const MarkPaymentAsChecked = createAsyncThunk(
    "mark-payment/mark-payment",
    async (arg) => {
      return httpRequest(`${BASE_URL}/api/Payment/mark-payment-as-cheked/${arg}`);
    }
);

const paymentSlice = createSlice({
    name: "remitta-payment",
    initialState,
    reducers: {
      removeFilterData: (state) => {
        state.filteredRemittaPayment = null;
      },
    },
    extraReducers: (builder) => {
      builder.addCase(fetchRemittaPayment.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchRemittaPayment.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.remittaPayment = payload;
      });
      builder.addCase(fetchRemittaPayment.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });

      //Mark as checked
      builder.addCase(MarkPaymentAsChecked.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(MarkPaymentAsChecked.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.markPayment = payload;
      });
      builder.addCase(MarkPaymentAsChecked.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });
    },
  });
  
  export default paymentSlice.reducer;
  export const { removeFilterData } = paymentSlice.actions