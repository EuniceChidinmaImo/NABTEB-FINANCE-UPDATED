import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import httpRequest from "../../utils/httpsRequest";
import { BASE_URL } from "../../../config/root";

const initialState = {
    workflow: null,
    allApprovalProcess: null,
    loading: false,
    error: null,
};

export const fetchGetWorkFlow = createAsyncThunk(
    "workflow/workflow",
    async (arg) => {
      return httpRequest(`${BASE_URL}/api/Aproval/get-approval-work-flow?searchTerm=${arg}`);
    }
);

export const getAllApprovalProcess = createAsyncThunk(
    "approval-processes/approval-processed",
    async () => {
      return httpRequest(`${BASE_URL}/api/Aproval/get-all-approval-processes`);
    }
);

const workFlowSlice = createSlice({
    name: "workflow",
    initialState,
    extraReducers: (builder) => {
      builder.addCase(fetchGetWorkFlow.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchGetWorkFlow.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.workflow = payload;
      });
      builder.addCase(fetchGetWorkFlow.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });

      //All Approval process
      builder.addCase(getAllApprovalProcess.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(getAllApprovalProcess.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.allApprovalProcess = payload;
      });
      builder.addCase(getAllApprovalProcess.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });
    },
  });
  
  export default workFlowSlice.reducer;