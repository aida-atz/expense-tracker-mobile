export type ApiErrorCode =
  | "BAD_REQUEST"
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "CONFLICT"
  | "VALIDATION_ERROR"
  | "RATE_LIMITED"
  | "SERVER_ERROR"
  | "NETWORK_ERROR"
  | "TIMEOUT"
  | "CANCELED"
  | "UNKNOWN_ERROR";

export type ApiErrorOptions = {
  message: string;
  code: ApiErrorCode;
  status?: number;
};

export type ApiErrorResponse = {
  message?: string;
  code?: string;
  errors?: unknown;
};
