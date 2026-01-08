import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import httpRequest from "../../utils/httpsRequest";
import { BASE_URL } from "../../../config/root";

const initialState = {
    approvals: null,
    singleApproval: null,
    loading: false,
    error: null,
};

export const fetchAllApproval = createAsyncThunk(
    "approval-all/approval-all",
    async (arg) => {
      return httpRequest(`${BASE_URL}/api/Aproval/get-all-approvals?pageNumber=${arg.page}&pageSize=${arg.limit}&status=${arg.status}&name=${arg.name}`);
    }
);
export const fetchSingleApproval = createAsyncThunk(
    "approval-single/approval-single",
    async (arg) => {
      return httpRequest(`${BASE_URL}/api/Aproval/get-approval/${arg}`);
    }
);

const approvalSlice = createSlice({
    name: "all-approval",
    initialState,
    extraReducers: (builder) => {
      builder.addCase(fetchAllApproval.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchAllApproval.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.approvals = payload;
      });
      builder.addCase(fetchAllApproval.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });

      //FETCHING SINGLE
      builder.addCase(fetchSingleApproval.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchSingleApproval.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.singleApproval = payload;
      });
      builder.addCase(fetchSingleApproval.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });
    },
  });
  
  export default approvalSlice.reducer;