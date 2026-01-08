import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import httpRequest from "../../utils/httpsRequest";
import { BASE_URL } from "../../../config/root";

const initialState = {
    auditLogs: null,
    filterAuditlogs: null,
    loading: false,
    filteredLoading: false,
    error: null,
};

export const fetchAuditLogs = createAsyncThunk(
    "audit-logs/audit-logs",
    async (arg) => {
      return httpRequest(`${BASE_URL}/api/AuditLog/all?pageNumber=${arg.pageNumber}&pageSize=${arg.pageLimit}&searchTerm=${arg.searchTerms}`);
    }
);

export const filteredAuditLogsByName = createAsyncThunk(
    "filter-audit-logs/filter-audit-logs",
    async (arg) => {
      return httpRequest(`${BASE_URL}/api/AuditLog/get-by-user-id/${arg}`);
    }
);

const auditLogSlice = createSlice({
    name: "audit-log",
    initialState,
    extraReducers: (builder) => {
      builder.addCase(fetchAuditLogs.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchAuditLogs.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.auditLogs = payload;
      });
      builder.addCase(fetchAuditLogs.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });

      //FITLERED BY USER ID
      builder.addCase(filteredAuditLogsByName.pending, (state) => {
        state.filteredLoading = true;
      });
      builder.addCase(filteredAuditLogsByName.fulfilled, (state, { payload }) => {
        state.filteredLoading = false;
        state.filterAuditlogs = payload;
      });
      builder.addCase(filteredAuditLogsByName.rejected, (state, { payload }) => {
        state.filteredLoading = false;
        state.error = payload?.message;
      });
    },
  });
  
  export default auditLogSlice.reducer;