import { expect, test } from "@playwright/test";
import { ROUTES } from "../src/shared/routes/routes";

test("the English shell displays the ready value returned by the API", async ({ page }) => {
  await page.route("http://127.0.0.1:3000/health/ready", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ status: "ready", role: "api-http", checks: { postgres: { ok: true } } }),
    }),
  );
  await page.goto(`/en${ROUTES.MARKETING_DIRECTOR.ROOT}`);
  await expect(page.getByRole("status")).toContainText("Service ready");
});

test("the Arabic shell reports backend unavailability truthfully", async ({ page }) => {
  await page.route("http://127.0.0.1:3000/health/ready", (route) =>
    route.fulfill({
      status: 503,
      contentType: "application/json",
      body: JSON.stringify({ status: "not_ready", role: "api-http", checks: { postgres: { ok: false } } }),
    }),
  );
  await page.goto(`/ar${ROUTES.MARKETING_DIRECTOR.ROOT}`);
  await expect(page.getByRole("status")).toContainText("الخدمة غير متاحة");
});

test("the shell retries transient network and server failures with backoff before recovery", async ({ page }) => {
  const attempts: number[] = [];
  await page.route("http://127.0.0.1:3000/health/ready", async (route) => {
    attempts.push(Date.now());
    if (attempts.length === 1) return route.abort("failed");
    if (attempts.length === 2) {
      return route.fulfill({
        status: 503,
        contentType: "application/json",
        body: JSON.stringify({ status: "not_ready", role: "api-http", checks: { postgres: { ok: false } } }),
      });
    }
    return route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ status: "ready", role: "api-http", checks: { postgres: { ok: true } } }),
    });
  });

  await page.goto(`/en${ROUTES.MARKETING_DIRECTOR.ROOT}`);
  await expect(page.getByRole("status")).toContainText("Service ready", { timeout: 10_000 });
  expect(attempts).toHaveLength(3);
  expect(attempts[1] - attempts[0]).toBeGreaterThanOrEqual(150);
  expect(attempts[2] - attempts[1]).toBeGreaterThanOrEqual(350);
});

test("a 4xx readiness response shows unavailable without retrying", async ({ page }) => {
  let attempts = 0;
  await page.route("http://127.0.0.1:3000/health/ready", (route) => {
    attempts += 1;
    return route.fulfill({
      status: 404,
      contentType: "application/json",
      body: JSON.stringify({ message: "Not found" }),
    });
  });

  await page.goto(`/en${ROUTES.MARKETING_DIRECTOR.ROOT}`);
  await expect(page.getByRole("status")).toContainText("Service unavailable");
  await page.waitForTimeout(1_000);
  expect(attempts).toBe(1);
});

test("the shell refetches after network connectivity returns", async ({ page, context }) => {
  let available = false;
  let attempts = 0;
  await page.route("http://127.0.0.1:3000/health/ready", (route) => {
    attempts += 1;
    if (!available) return route.abort("failed");
    return route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ status: "ready", role: "api-http", checks: { postgres: { ok: true } } }),
    });
  });

  await page.goto(`/en${ROUTES.MARKETING_DIRECTOR.ROOT}`);
  await expect(page.getByRole("status")).toContainText("Service unavailable", { timeout: 10_000 });
  const failedAttempts = attempts;
  expect(failedAttempts).toBe(4); // Initial request plus three bounded retries.
  available = true;
  await context.setOffline(true);
  await context.setOffline(false);
  await expect(page.getByRole("status")).toContainText("Service ready", { timeout: 10_000 });
  expect(attempts).toBeGreaterThan(failedAttempts);
});
