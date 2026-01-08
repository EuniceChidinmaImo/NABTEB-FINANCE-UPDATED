import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import httpRequest from "../../utils/httpsRequest";
import { BASE_URL } from "../../../config/root";

const initialState = {
    revenue_per_period: null,
    revenue_head_code: null,
    admin_dashboard: null,
    reciept_per_revenue_code: null,
    loading: false,
    error: null,
};

export const fetchRevenuePerPeriod = createAsyncThunk(
    "revenue-per-period/revenue-per-period",
    async (arg) => {
      return httpRequest(`${BASE_URL}/api/RevenueDashboard/get-revenue-per-period?startDate=${arg.startDate}&endDate=${arg.endDate}`);
    }
);

export const fetchRevenueHeadAndCode = createAsyncThunk(
    "revenue-head-code/revenue-head-code",
    async () => {
      return httpRequest(`${BASE_URL}/api/RevenueDashboard/get-listof-revenue-head-and-code`);
    }
);

export const fetchRecieptPerRevenueCode = createAsyncThunk(
    "reciept-revenue-code/reciept-revenue-code",
    async () => {
      return httpRequest(`${BASE_URL}/api/RevenueDashboard/get-numberofreceipts-per-revenuecode`);
    }
);

export const fetchAdminDashboard = createAsyncThunk(
    "admin-dashboard/admin-dashboard",
    async () => {
      return httpRequest(`${BASE_URL}/api/UserDashBoard/get-users-by-division`);
    }
);

const dashboardSlice = createSlice({
    name: "revenue-dashboard",
    initialState,
    extraReducers: (builder) => {
      builder.addCase(fetchRevenuePerPeriod.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchRevenuePerPeriod.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.revenue_per_period = payload;
      });
      builder.addCase(fetchRevenuePerPeriod.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });

      //REVENUE HEAD CODE
      builder.addCase(fetchRevenueHeadAndCode.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchRevenueHeadAndCode.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.revenue_head_code = payload;
      });
      builder.addCase(fetchRevenueHeadAndCode.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });

      //RECIEPT PER REVENUE CODE
      builder.addCase(fetchRecieptPerRevenueCode.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchRecieptPerRevenueCode.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.reciept_per_revenue_code = payload;
      });
      builder.addCase(fetchRecieptPerRevenueCode.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });


      //ADMIN DASHBOARD
      builder.addCase(fetchAdminDashboard.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchAdminDashboard.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.admin_dashboard = payload;
      });
      builder.addCase(fetchAdminDashboard.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });
    },
  });
  
  export default dashboardSlice.reducer;