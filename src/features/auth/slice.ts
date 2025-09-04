import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AuthState } from "./types/state";
import { forgotPassword, loginUser, registerUser, resetPassword } from "./action";
import type { LoginResponse, SignUpResponse } from "./types/response";
import { isTokenValid } from "../../utils/auth/authHelper";

const initialToken = localStorage.getItem("accessToken");

const initialState: AuthState = {
    user: null,
    accessToken: initialToken,
    isAuthenticated: isTokenValid(initialToken),
    isResetMailSent: false,
    isResetPasswordSuccess: false,
    loading: false,
    error: null,
};

const authSlice = createSlice({
    name: "userAuth",
    initialState,
    reducers: {
        setToken: (state, action: PayloadAction<string>) => {
            state.accessToken = action.payload;
            state.isAuthenticated = true;
            localStorage.setItem("accessToken", action.payload);
        },
        clearToken: (state) => {
            state.accessToken = null;
            state.isAuthenticated = false;
            localStorage.removeItem("accessToken");
        },
        checkAuth: (state) => {
            state.isAuthenticated = isTokenValid(state.accessToken);
        },
        clearError: (state) => {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(registerUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(
                registerUser.fulfilled,
                (state, action: PayloadAction<SignUpResponse>) => {
                    state.loading = false;
                    state.user = action.payload;
                }
            )
            .addCase(registerUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload ?? { headers: { message: "Unknown error" } };
            })

            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(
                loginUser.fulfilled, (state, action: PayloadAction<LoginResponse>) => {
                    state.loading = false;
                    state.user = action.payload;
                }
            )
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload ?? { headers: { message: "Something went wrong" } };
            })

            .addCase(forgotPassword.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.isResetMailSent = false;
            })
            .addCase(forgotPassword.fulfilled, (state) => {
                state.loading = false;
                state.isResetMailSent = true
            })
            .addCase(forgotPassword.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload ?? { headers: { message: "Something went wrong" } };
            })

            .addCase(resetPassword.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.isResetMailSent = false;
            })
            .addCase(resetPassword.fulfilled, (state) => {
                state.loading = false;
                state.isResetMailSent = true; 
            })
            .addCase(resetPassword.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload ?? { headers: { message: "Something went wrong" } };
            });
        },
    }
);

export const { setToken, clearToken, clearError } = authSlice.actions;
export default authSlice.reducer;
