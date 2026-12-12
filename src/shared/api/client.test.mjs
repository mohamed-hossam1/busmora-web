import { expect, mock, test } from "bun:test";

process.env.NEXT_PUBLIC_API_BASE_URL = "http://127.0.0.1:3000";
const { apiClient } = await import("./client.ts");

test("the shared client exposes the backend error envelope and actual HTTP status", async () => {
  const error = {
    code: "FORBIDDEN",
    messageKey: "errors.forbidden",
    details: { action: "read" },
    correlationId: "request-123",
  };
  const fetch = mock(async () => Response.json({ error }, { status: 403 }));

  await expect(apiClient.GET("/health/ready", { fetch })).rejects.toMatchObject({
    name: "ApiError",
    ...error,
    status: 403,
  });
});

test("probe and non-JSON HTTP errors get a safe fallback with their original status", async () => {
  for (const response of [
    Response.json({ status: "not_ready" }, {
      status: 503,
      headers: { "X-Request-Id": "probe-123" },
    }),
    new Response("Proxy response", { status: 404 }),
  ]) {
    const fetch = mock(async () => response);
    await expect(apiClient.GET("/health/ready", { fetch })).rejects.toMatchObject({
      name: "ApiError",
      status: response.status,
      code: "HTTP_ERROR",
      messageKey: "errors.requestFailed",
      details: {},
      correlationId: response.headers.get("X-Request-Id"),
    });
  }
});
