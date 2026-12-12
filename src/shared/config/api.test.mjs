import { expect, test } from "bun:test";
import { parseApiOrigin } from "./api-origin.ts";

test("API origin validation accepts an absolute origin and normalizes its trailing slash", () => {
  expect(parseApiOrigin(" https://api.example.invalid/ ")).toBe("https://api.example.invalid");
  expect(parseApiOrigin("http://127.0.0.1:3000")).toBe("http://127.0.0.1:3000");
});

test("API origin validation rejects relative, credentialed and path-bearing URLs", () => {
  for (const value of [
    "/api",
    "ftp://api.example.invalid",
    "https://user:pass@api.example.invalid",
    "https://api.example.invalid/v1",
    "https://api.example.invalid?debug=1",
  ]) {
    expect(() => parseApiOrigin(value)).toThrow(/absolute HTTP\(S\) origin/);
  }
});

test("API client rejects a missing public API origin instead of using browser localhost", async () => {
  const original = process.env.NEXT_PUBLIC_API_BASE_URL;
  delete process.env.NEXT_PUBLIC_API_BASE_URL;
  try {
    await expect(import("../api/client.ts")).rejects.toThrow(/NEXT_PUBLIC_API_BASE_URL/);
  } finally {
    if (original === undefined) delete process.env.NEXT_PUBLIC_API_BASE_URL;
    else process.env.NEXT_PUBLIC_API_BASE_URL = original;
  }
});
