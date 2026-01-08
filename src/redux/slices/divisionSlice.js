import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import httpRequest from "../../utils/httpsRequest";
import { BASE_URL } from "../../../config/root";

const initialState = {
    division: null,
    singleDivison: null,
    loading: false,
    error: null,
};

export const fetchDivisions = createAsyncThunk(
    "divison/divison",
    async (arg) => {
      return httpRequest(`${BASE_URL}/api/Division/all?searchTerm=${arg}`);
    }
);

export const fetchSingleDivisions = createAsyncThunk(
    "single-divison/single-divison",
    async (arg) => {
      return httpRequest(`${BASE_URL}/api/Division/${arg}`);
    }
);

const divisionSlices = createSlice({
    name: "division",
    initialState,
    extraReducers: (builder) => {
      builder.addCase(fetchDivisions.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchDivisions.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.division = payload;
      });
      builder.addCase(fetchDivisions.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });

      //single division
      builder.addCase(fetchSingleDivisions.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchSingleDivisions.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.singleDivison = payload;
      });
      builder.addCase(fetchSingleDivisions.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });
    },
  });
  
  export default divisionSlices.reducer;