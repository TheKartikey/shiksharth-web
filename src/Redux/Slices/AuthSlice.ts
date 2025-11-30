import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  mobile: null,
  token: null,
  refreshToken: null,
  user: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuthData: (state, action) => {
      Object.assign(state, action.payload);

      if (action.payload.token || action.payload.user) {
        state.isAuthenticated = true;
      }
    },
    logout: (state) => {
      state.token = null;
      state.refreshToken = null;
      state.user = null;
      state.isAuthenticated = false;
    },
  },
});

export const { setAuthData, logout } = authSlice.actions;
export default authSlice.reducer;
