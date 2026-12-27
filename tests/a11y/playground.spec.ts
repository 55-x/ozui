import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("button demo has no automated accessibility violations", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "button", exact: true }).click();
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test("all registry demos have no automated accessibility violations", async ({ page }) => {
  test.setTimeout(120_000);
  await page.goto("/");
  await page.getByRole("button", { name: "RTL mode" }).click();
  await expect(page.locator("[dir='rtl']")).toHaveCount(1);
  const demos = await page.getByRole("navigation", { name: "Component demos" }).getByRole("button").allTextContents();
  for (const name of demos) {
    await page.getByRole("button", { name, exact: true }).click();
    await expect(page.getByRole("heading", { level: 2, name, exact: true })).toBeVisible();
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations, `${name} demo violations`).toEqual([]);
  }
});

test("dialog supports keyboard open, focus, and escape close", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "dialog", exact: true }).click();
  await page.getByRole("button", { name: "Open dialog" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog", { name: "Rename project" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});
