import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("reference page lists all 87 components in registry order", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Components", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "AI patterns", exact: true })).toBeVisible();
  await expect(page.locator("article[id]")).toHaveCount(87);
  const firstEntries = await page.locator("article[id]").evaluateAll((articles) => articles.slice(0, 5).map((article) => article.id));
  expect(firstEntries).toEqual(["button", "badge", "card", "input", "dialog"]);
  expect(await page.locator("article[id]").last().getAttribute("id")).toBe("ai-chat");
});

test("reference navigation, RTL, and visible previews are accessible", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "RTL", exact: true }).click();
  await expect(page.locator("[dir='rtl']")).toHaveCount(1);
  await page.getByRole("link", { name: "combobox", exact: true }).click();
  const preview = page.locator("#combobox [data-slot='component-preview']");
  await expect(preview).toHaveAttribute("data-loaded", "true");
  const results = await new AxeBuilder({ page }).include("#combobox").analyze();
  expect(results.violations).toEqual([]);
});

test("dialog preview supports keyboard open, focus, and escape close", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "dialog", exact: true }).click();
  const preview = page.locator("#dialog [data-slot='component-preview']");
  await expect(preview).toHaveAttribute("data-loaded", "true");
  await page.getByRole("button", { name: "Open dialog" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog", { name: "Rename project" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("mobile component navigation closes after a jump", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Browse all 87 entries" }).click();
  await page.getByRole("link", { name: "combobox", exact: true }).click();
  await expect(page).toHaveURL(/#combobox$/);
  await expect(page.getByRole("button", { name: "Browse all 87 entries" })).toBeVisible();
  await expect(page.locator("#combobox [data-slot='component-preview']")).toHaveAttribute("data-loaded", "true");
});
