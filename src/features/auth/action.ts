import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../utils/axios/axiosInstance";
import type {
    ForgotPasswordResponse,
    LoginResponse,
    ResetPasswordResponse,
    SignUpResponse,
} from "./types/response";
import type {
    SignUpRequest,
    LoginRequest,
    ForgotPasswordRequest,
    ResetPasswordRequest,
} from "./types/request";
import { setToken } from "./slice";
import type { ApiErrorResponse } from "../../interface/common/base";

export const USER_AUTH_BASE_URL = "/auth/user";

const createErrorResponse = (message: string): ApiErrorResponse => ({
    headers: { message }
});

export const registerUser = createAsyncThunk< SignUpResponse, SignUpRequest, { rejectValue: ApiErrorResponse }>
    ("userAuth/userRegistration", async (registerData, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.post<SignUpResponse>(
                `${USER_AUTH_BASE_URL}/register`,
                registerData
            );
            return response.data;
        } catch (error: any) {
            const errorMessage = error.response?.data?.headers?.message || error.response?.data?.message || "Something went wrong";
            return rejectWithValue(createErrorResponse(errorMessage));
        }
    }
);

export const loginUser = createAsyncThunk<LoginResponse, LoginRequest, { rejectValue: ApiErrorResponse }>
    ("userAuth/userLogin", async (loginData, { rejectWithValue, dispatch }) => {
        try {
            const response = await axiosInstance.post<LoginResponse>(
                `${USER_AUTH_BASE_URL}/sign-in`,
                loginData
            );

            const token = response.data.accessToken;
            if (token) {
                dispatch(setToken(token));
            }

            return response.data;
        } catch (error: any) {
            const errorMessage = error.response?.data?.headers?.message || error.response?.data?.message || "Login failed something went wrong";
            return rejectWithValue(createErrorResponse(errorMessage));
        }
    }
);

export const forgotPassword = createAsyncThunk<ForgotPasswordResponse, ForgotPasswordRequest, { rejectValue: ApiErrorResponse }>
    ("auth/forgotPassword", async (forgotPasswordData, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.post<ForgotPasswordResponse>(
                "/auth/forget-password/reset-token",
                forgotPasswordData
            );
            return response.data;
        } catch (err: any) {
            const errorMessage = err.response?.data?.headers?.message || err.response?.data?.message || "Something went wrong";
            
            return rejectWithValue(createErrorResponse(errorMessage));
        }
    }
);

export const resetPassword = createAsyncThunk< ResetPasswordResponse, ResetPasswordRequest, { rejectValue: ApiErrorResponse }>
    ("auth/resetPassword", async (resetPasswordData, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.post<ResetPasswordResponse>(
                "/auth/forget-password/reset-password",
                resetPasswordData
            );
            return response.data;
        } catch (err: any) {
            const errorMessage = err.response?.data?.headers?.message || err.response?.data?.message || "Failed to reset password";
            return rejectWithValue(createErrorResponse(errorMessage));
        }
    }
);