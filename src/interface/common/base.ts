export interface ApiErrorResponse {
  headers?: {
    message?: string;
    status?: string;
    statusCode?: string;
  };
  errorList?: Record<string, string>; 
}
