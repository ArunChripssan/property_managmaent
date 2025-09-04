export interface SignUpRequest {
    appKey: string;
    name: string;
    contactNumber: string;
    email: string;
    location: string;
    password: string;
    confirmPassword: string;
}

export interface LoginRequest {
    appKey: string;
    email: string;
    password: string;
}

export interface ForgotPasswordRequest {
    appKey: string;
    email: string;
}

export interface ResetPasswordRequest {
    token: string;
    newPassword: string;
    confirmPassword: string;
}
