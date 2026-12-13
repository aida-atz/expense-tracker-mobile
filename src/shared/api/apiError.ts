import type { ApiErrorCode, ApiErrorOptions } from "./api.types";

export class ApiError extends Error {
  readonly code: ApiErrorCode;

  readonly status?: number;

  constructor(options: ApiErrorOptions) {
    super(options.message);

    this.name = "ApiError";

    this.code = options.code;
    this.status = options.status;
  }
}
