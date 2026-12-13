import { ApiError } from "@/shared/api";

type AuthOperation = "login" | "register";

export function getAuthErrorMessage(
  error: unknown,
  operation: AuthOperation,
): string {
  if (!(error instanceof ApiError)) {
    return "Something went wrong. Please try again.";
  }

  if (operation === "login" && error.code === "UNAUTHORIZED") {
    return "Invalid email or password.";
  }

  if (operation === "register" && error.code === "CONFLICT") {
    return "An account with this email already exists.";
  }

  return error.message;
}
