import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import httpRequest from "../../utils/httpsRequest";
import { BASE_URL } from "../../../config/root";

const initialState = {
  userlist: null,
  loading: false,
  error: null,
};

export const fetchUserList = createAsyncThunk(
    "user-list/user-lisr",
    async (arg) => {
      return httpRequest(`${BASE_URL}/api/Account/get-all-users?searchTerm=${arg}`);
    }
);

const userListSlice = createSlice({
    name: "user-list",
    initialState,
    extraReducers: (builder) => {
      builder.addCase(fetchUserList.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchUserList.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.userlist = payload;
      });
      builder.addCase(fetchUserList.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload?.message;
      });
    },
  });
  
  export default userListSlice.reducer;