import { expect, test } from "@playwright/test";

test("BehaviorGPT film player switches chapters and links to the model overview in both languages", async ({
  page,
}) => {
  for (const lang of ["en", "zh"] as const) {
    await page.goto(`/${lang}/`);
    await expect(page.locator(".top nav a")).toHaveCount(3);
    await expect(page.locator(".lab > section")).toHaveCount(3);
    const stage = page.locator("[data-behavior-thesis]");
    await expect(stage).toBeVisible();
    await expect(stage).not.toContainText("A3");
    const video = stage.locator("video");
    await expect(video).toHaveAttribute(
      "poster",
      new RegExp(`^/behaviorgpt/a3\\.webp\\?v=[0-9a-f]{12}$`),
    );

    const buttons = stage.locator("[data-chapter]");
    await expect(buttons).toHaveCount(4);
    await expect(buttons.nth(0)).toHaveAttribute("aria-pressed", "true");

    for (let i = 0; i < 4; i++) {
      await buttons.nth(i).click();
      await expect(buttons.nth(i)).toHaveAttribute("aria-pressed", "true");
      await expect(stage.locator("[data-ch-idx]")).toHaveText(`0${i + 1}`);
    }

    await expect(page.getByRole("link", { name: /UMR/ })).toBeVisible();
    await expect(page.getByRole("link", { name: /MotionViewer/ })).toBeVisible();
    await page.locator(".report .resources a").first().click();
    await expect(page).toHaveURL(new RegExp("/"+lang+"/blog/behaviorgpt/$"));
  }
});

test("BehaviorGPT design note renders cleanly on mobile without overflow", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  for (const lang of ["en", "zh"] as const) {
    const res = await page.goto(`/${lang}/blog/behaviorgpt/`);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator(".articlebody section")).toHaveCount(2);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
  }
});
