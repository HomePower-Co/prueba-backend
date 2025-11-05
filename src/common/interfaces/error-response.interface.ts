export interface ErrorResponse {
  statusCode: number;
  timestamp: string;
  path: string;
  method: string;
  message: string | string[];
  code?: string;
}

export interface AppExceptionResponse {
  message: string;
  code?: string;
}

export interface HttpExceptionResponse {
  message?: string | string[];
  error?: string;
  statusCode?: number;
}
