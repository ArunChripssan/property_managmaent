import type { ApiErrorResponse } from "../../../interface/common/base";
import type { ForgotPasswordResponse, LoginResponse, ResetPasswordResponse, SignUpResponse } from "./response";

export interface AuthState {
    user: SignUpResponse | LoginResponse | ForgotPasswordResponse | ResetPasswordResponse | null;
    accessToken: string | null;
    isAuthenticated: boolean;
    isResetMailSent: boolean;
    isResetPasswordSuccess: boolean;
    loading: boolean;
    error: ApiErrorResponse | null
}
