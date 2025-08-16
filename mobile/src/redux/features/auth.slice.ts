import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { GetUserDto, LoginResponseDto,  } from "../../app/core/openapi";
import { authApi } from "../../api/auth.api";
import { RootState } from "../store";

type AuthState = {
  user: GetUserDto | null;
  accessToken: string | null;
};

const initialState: AuthState = {
  user: null,
  accessToken: null
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    saveUser: (state, action: PayloadAction<LoginResponseDto>) => {
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
    },
    signOut: (state) => {
      state.user = null;
      state.accessToken = null;
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(authApi.endpoints.login.matchFulfilled, (state, { payload }) => {
      state.user = payload.user;
      state.accessToken = payload.accessToken;
    }),
    builder.addMatcher(authApi.endpoints.register.matchFulfilled, (state, { payload }) => {
      state.user = payload.user;
      state.accessToken = payload.accessToken;
    })
  },

});

export const { signOut, saveUser } = authSlice.actions;
export const selectCurrentUser = (state: RootState) => state.authReducer.user;
export default authSlice.reducer;