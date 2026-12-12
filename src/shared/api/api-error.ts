import type { components } from "./generated/schema";

type ErrorDetails = components["schemas"]["ApiErrorDetailsDto"]["details"];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export class ApiError extends Error {
  constructor(
    readonly code: string,
    readonly messageKey: string,
    readonly details: ErrorDetails,
    readonly correlationId: string | null,
    readonly status: number,
  ) {
    super(messageKey);
    this.name = "ApiError";
  }

  static async fromResponse(response: Response): Promise<ApiError> {
    const body: unknown = await response.json().catch(() => undefined);
    const error = isRecord(body) && isRecord(body.error) ? body.error : undefined;
    const correlationId = response.headers.get("X-Request-Id");

    return new ApiError(
      typeof error?.code === "string" ? error.code : "HTTP_ERROR",
      typeof error?.messageKey === "string" ? error.messageKey : "errors.requestFailed",
      isRecord(error?.details) ? error.details : {},
      typeof error?.correlationId === "string" ? error.correlationId : correlationId,
      response.status,
    );
  }
}
