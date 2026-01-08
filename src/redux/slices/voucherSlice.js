import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import httpRequest from "../../utils/httpsRequest";
import { BASE_URL } from "../../../config/root";

const initialState = {
  vouchers: null,
  voucher_types: null,
  voucher_type_for_staff: null,
  loading: false,
  error: null,
};

export const fetchAllVouchers = createAsyncThunk(
  "all-voucher/all-voucher",
  async () => {
    return httpRequest(`${BASE_URL}/api/Expenditure/all-vouchers`);
  }
);

export const fetchVouchersTypes = createAsyncThunk(
  "type-voucher/type-voucher",
  async () => {
    return httpRequest(`${BASE_URL}/api/Expenditure/get-all-vouching-types`);
  }
);

export const fetchVouchersTypesForStaff = createAsyncThunk(
  "staff-type-voucher/staff-type-voucher",
  async () => {
    return httpRequest(`${BASE_URL}/api/Expenditure/get-all-vouching-types-for-staff`);
  }
);

const voucherSlice = createSlice({
    name: "all-voucher",
    initialState,
    extraReducers: (builder) => {
      builder.addCase(fetchAllVouchers.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchAllVouchers.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.vouchers = payload;
      });
      builder.addCase(fetchAllVouchers.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });

      //ALL VOUCHER TYPES
      builder.addCase(fetchVouchersTypes.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchVouchersTypes.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.voucher_types = payload;
      });
      builder.addCase(fetchVouchersTypes.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });

      //ALL VOUCHER TYPES FOR STAFFS
      builder.addCase(fetchVouchersTypesForStaff.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchVouchersTypesForStaff.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.voucher_type_for_staff = payload;
      });
      builder.addCase(fetchVouchersTypesForStaff.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });
    },
  });
  
  export default voucherSlice.reducer;