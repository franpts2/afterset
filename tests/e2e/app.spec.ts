import { expect, test } from "@playwright/test";

test("renders the archive preview without horizontal overflow", async ({
  page,
}) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/Afterset/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: /live music, filed by night\./i,
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: /on your calendar/i }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: /a night worth keeping/i }),
  ).toBeVisible();
  await expect(
    page.locator('[aria-label="Visibility: Only you"]'),
  ).toBeVisible();
  await expect(
    page.locator('[aria-label="Visibility: Followers"]').first(),
  ).toBeVisible();

  const hasHorizontalOverflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth >
      document.documentElement.clientWidth,
  );
  expect(hasHorizontalOverflow).toBe(false);
});

test("supports client routes, SPA fallback, and the Worker API", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Explore" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: /nothing on the bill yet/i }),
  ).toBeVisible();

  await page.goto("/not-on-the-setlist");
  await expect(
    page.getByRole("heading", { level: 1, name: /lost after the encore/i }),
  ).toBeVisible();

  const response = await request.get("/api/health");
  expect(response.status()).toBe(200);
  expect(response.headers()["cache-control"]).toBe("no-store");
  expect(await response.json()).toMatchObject({
    status: "ok",
    service: "afterset-api",
    environment: "local",
  });
});

test("guards private routes while signed out", async ({ page }) => {
  await page.route("**/api/auth/get-session", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: "null",
    }),
  );
  await page.route("**/api/auth/providers", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ google: false }),
    }),
  );

  await page.goto("/new");

  await expect(
    page.getByRole("heading", { level: 1, name: /sign in to continue/i }),
  ).toBeVisible();
  await expect(
    page
      .locator("#main-content")
      .getByRole("button", { name: /google sign-in is not configured/i }),
  ).toBeDisabled();
});
