import { test, expect } from "@playwright/test";
test("homepage, chat platforms, filters and booking are usable", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.getByRole("button", { name: "# sales", exact: true }).click();
  await expect(page.locator('[data-stage="3"]')).toBeVisible();
  await page.getByRole("radio", { name: "With Teams" }).click();
  await expect(page.getByRole("radio", { name: "With Teams" })).toHaveAttribute(
    "aria-checked",
    "true",
  );
  await page.getByRole("radio", { name: "On Slack" }).click();
  await page
    .getByRole("button", { name: "Book a call", exact: true })
    .first()
    .click();
  await expect(page.locator("dialog[open]")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog[open]")).toHaveCount(0);
  await page.locator("#use-cases").scrollIntoViewIfNeeded();
  const filters = page.locator("#use-cases button");
  for (const button of await filters.all()) {
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
  }
  expect(errors).toEqual([]);
});
for (const width of [1920, 1440, 1280, 1024, 768, 390, 375, 320])
  test(`responsive ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await page.locator("footer").scrollIntoViewIfNeeded();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    expect(
      await page
        .locator("img")
        .evaluateAll((images) =>
          images
            .filter(
              (i) =>
                i instanceof HTMLImageElement && i.complete && !i.naturalWidth,
            )
            .map((i) => i.getAttribute("src")),
        ),
    ).toEqual([]);
  });
test("reduced motion settles the chat and preserves content", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator('[data-stage="3"]')).toBeVisible();
  await page.locator("#walk").scrollIntoViewIfNeeded();
  await expect(
    page
      .getByText("Ask anything about this list…", {
        exact: true,
      })
      .first(),
  ).toBeVisible();
});

test("coaching advances through the measured list and typing states after wheel input", async ({
  page,
}) => {
  test.setTimeout(45000);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.mouse.wheel(0, 1100);
  await expect(page.locator('#walk [data-t="ask"]')).toBeVisible({
    timeout: 18000,
  });
  await expect(page.locator("#walk [data-typed]")).toHaveText(
    "Research each account and draft a first email.",
    { timeout: 18000 },
  );
  await page.mouse.wheel(0, 1800);
  await page.mouse.wheel(0, -1800);
  await expect(page.locator("#walk")).toBeVisible();
});
