export interface SignUpResponse {
    header: {
        message: string;
        status: string;
        statusCode: string;
    };
}

export interface LoginResponse {
    id: string;
    email: string;
    accessToken: string;
}

export interface ForgotPasswordResponse {
    header: {
        message: string;
        status: string;
        statusCode: string;
    };
}

export interface ResetPasswordResponse {
    header: {
        message: string;
        status: string;
        statusCode: string;
    };
}
