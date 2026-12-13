import axios from "axios";
import type { ApiErrorCode } from "./api.types";
import { ApiError } from "./apiError";

function getErrorCode(status: number): ApiErrorCode {
  if (status >= 500) {
    return "SERVER_ERROR";
  }

  switch (status) {
    case 400:
      return "BAD_REQUEST";

    case 401:
      return "UNAUTHORIZED";

    case 403:
      return "FORBIDDEN";

    case 404:
      return "NOT_FOUND";

    case 409:
      return "CONFLICT";

    case 422:
      return "VALIDATION_ERROR";

    case 429:
      return "RATE_LIMITED";

    default:
      return "UNKNOWN_ERROR";
  }
}
const errorMessages: Record<ApiErrorCode, string> = {
  BAD_REQUEST: "Invalid request. Please check your information.",

  UNAUTHORIZED: "Authentication failed. Please sign in again.",

  FORBIDDEN: "You do not have permission to perform this action.",

  NOT_FOUND: "The requested resource was not found.",

  CONFLICT: "A conflict occurred with the existing data.",

  VALIDATION_ERROR: "Please check the information you entered.",

  RATE_LIMITED: "Too many requests. Please try again later.",

  SERVER_ERROR: "Something went wrong on the server. Please try again later.",

  NETWORK_ERROR:
    "Unable to connect to the server. Please check your connection.",

  TIMEOUT: "The request timed out. Please try again.",

  CANCELED: "The request was canceled.",

  UNKNOWN_ERROR: "An unexpected error occurred.",
};
export function normalizeApiError(error: unknown): ApiError {
  if (error instanceof ApiError) {
    return error;
  }
  if (axios.isCancel(error)) {
    return new ApiError({
      code: "CANCELED",
      message: errorMessages.CANCELED,
    });
  }

  if (!axios.isAxiosError(error)) {
    return new ApiError({
      code: "UNKNOWN_ERROR",
      message: errorMessages.UNKNOWN_ERROR,
    });
  }

  if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
    return new ApiError({
      code: "TIMEOUT",
      message: errorMessages.TIMEOUT,
    });
  }

  if (error.response) {
    const status = error.response.status;

    const code = getErrorCode(status);

    return new ApiError({
      code,
      status,
      message: errorMessages[code],
    });
  }

  if (
    error.code === "ERR_NETWORK" ||
    error.code === "ECONNREFUSED" ||
    error.request
  ) {
    return new ApiError({
      code: "NETWORK_ERROR",
      message: errorMessages.NETWORK_ERROR,
    });
  }

  return new ApiError({
    code: "UNKNOWN_ERROR",
    message: errorMessages.UNKNOWN_ERROR,
  });
}
