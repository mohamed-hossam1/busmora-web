import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { ROUTES } from "../src/shared/routes/routes";

const destinations = [
  [ROUTES.MARKETING_DIRECTOR.ROOT, "Marketing Director", "مدير التسويق"],
  [ROUTES.ROADMAP.ROOT, "Roadmap", "خريطة الطريق"],
  [ROUTES.BRAIN.ROOT, "Business Brain", "ذاكرة الأعمال"],
  [ROUTES.DELIVERABLES.ROOT, "Deliverables", "المخرجات"],
  [ROUTES.SCHEDULING.ROOT, "Scheduling", "الجدولة"],
  [ROUTES.SETTINGS, "Settings", "الإعدادات"],
] as const;

for (const locale of ["ar", "en"] as const) {
  test(`the ${locale} workspace has no serious automated accessibility findings`, async ({ page }) => {
    await page.goto(`/${locale}${ROUTES.ROADMAP.ROOT}`);
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(result.violations.filter(({ impact }) => impact === "serious" || impact === "critical")).toEqual([]);
  });

  test(`each ${locale} destination has a shell and a translated empty state`, async ({ page }) => {
    for (const [path, english, arabic] of destinations) {
      const name = locale === "ar" ? arabic : english;
      const response = await page.goto(`/${locale}${path}`);
      expect(response?.ok()).toBe(true);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.locator("html")).toHaveAttribute("dir", locale === "ar" ? "rtl" : "ltr");
      await expect(page.getByRole("heading", { level: 1, name })).toBeVisible();
      const nav = page.getByRole("navigation");
      await expect(nav.getByRole("link")).toHaveCount(6);
      await expect(nav.getByRole("link", { name, exact: true })).toHaveAttribute("aria-current", "page");
      await expect(page.getByRole("main").getByRole("paragraph")).toHaveText(/\S/);
    }
  });

  test(`retired ${locale} destinations return 404`, async ({ request }) => {
    for (const path of ["/today", "/outcomes", "/reviews", "/outcomes-and-reviews", "/dashboard"]) {
      const response = await request.get(`/${locale}${path}`);
      expect(response.status()).toBe(404);
    }
  });

  test(`mixed-script text remains readable in the ${locale} workspace`, async ({ page }) => {
    await page.goto(`/${locale}${ROUTES.MARKETING_DIRECTOR.ROOT}`);

    // Use a fixture for bidi rendering so the real workspace remains empty.
    const main = page.getByRole("main");
    await main.evaluate((workspace) => {
      const paragraph = document.createElement("p");
      const arabic = document.createElement("bdi");
      arabic.lang = "ar";
      arabic.textContent = "مساحة العمل";
      const name = document.createElement("bdi");
      name.textContent = "BusMora 123";
      const link = document.createElement("a");
      link.href = "#workspace-content";
      link.lang = "en";
      link.dir = "ltr";
      link.textContent = "Read more";
      paragraph.append(arabic, " — ", name, " — ", link);
      workspace.append(paragraph);
    });
    await expect(main.getByText("BusMora 123", { exact: true })).toBeVisible();
    await expect(main.getByRole("link", { name: "Read more" })).toBeVisible();
    const order = await main.getByText("مساحة العمل", { exact: true }).evaluate((arabic) => {
      const name = arabic.nextElementSibling!;
      const link = name.nextElementSibling!;
      const range = document.createRange();
      const center = (rect: DOMRect) => (rect.left + rect.right) / 2;

      range.setStart(name.firstChild!, 0);
      range.setEnd(name.firstChild!, 7);
      const word = range.getBoundingClientRect();
      range.setStart(name.firstChild!, 8);
      range.setEnd(name.firstChild!, 11);
      const number = range.getBoundingClientRect();

      return {
        arabic: center(arabic.getBoundingClientRect()),
        word: center(word),
        number: center(number),
        link: center(link.getBoundingClientRect()),
      };
    });
    expect(order.word).toBeLessThan(order.number);
    if (locale === "ar") {
      expect(order.arabic).toBeGreaterThan(order.number);
      expect(order.link).toBeLessThan(order.word);
    } else {
      expect(order.arabic).toBeLessThan(order.word);
      expect(order.link).toBeGreaterThan(order.number);
    }
  });
}

test("a keyboard user on a phone can skip navigation and switch languages", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto(`/ar${ROUTES.ROADMAP.ROOT}?view=compact`);
  await page.keyboard.press("Tab");
  const skip = page.locator('a[href="#workspace-content"]');
  await expect(skip).toBeFocused();
  await expect(skip).toHaveCSS("outline-width", "2px");
  await page.keyboard.press("Tab");
  const switcher = page.getByRole("link", { name: "English", exact: true });
  await expect(switcher).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();

  // Start at the top again to reach the switcher through the browser's Tab order.
  await page.goto(`/ar${ROUTES.ROADMAP.ROOT}?view=compact`);
  await expect(switcher).toHaveAttribute("href", "/en/roadmap?view=compact");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(switcher).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/en\/roadmap\?view=compact$/);
  await page.reload();
  await expect(page.getByRole("heading", { level: 1, name: "Roadmap" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);

  await page.keyboard.press("Tab");
  await expect(page.locator('a[href="#workspace-content"]')).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "العربية", exact: true })).toBeFocused();
  for (const [, name] of destinations) {
    await page.keyboard.press("Tab");
    await expect(page.getByRole("navigation").getByRole("link", { name, exact: true })).toBeFocused();
  }
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/en\/settings$/);
  await expect(page.getByRole("heading", { level: 1, name: "Settings" })).toBeVisible();
});

test("opening the language link address in a new tab preserves repeated query keys and a fragment", async ({ page, context }) => {
  const suffix = "?view=compact&view=list#workspace-content";
  await page.goto(`/ar${ROUTES.ROADMAP.ROOT}${suffix}`);
  const switcher = page.getByRole("link", { name: "English", exact: true });
  await expect(switcher).toHaveAttribute("href", `/en${ROUTES.ROADMAP.ROOT}${suffix}`);
  const newTab = await context.newPage();
  await newTab.goto(await switcher.evaluate((anchor: HTMLAnchorElement) => anchor.href));
  await expect(newTab).toHaveURL(`/en${ROUTES.ROADMAP.ROOT}${suffix}`);
  await expect(newTab.locator("html")).toHaveAttribute("lang", "en");
});
