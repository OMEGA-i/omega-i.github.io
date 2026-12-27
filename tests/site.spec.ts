import { expect, test } from "@playwright/test";

test("home, report links and persistent bilingual navigation", async ({
  page,
}) => {
  for (const lang of ["en", "zh"]) {
    await page.goto("/" + lang + "/");
    await expect(page.locator(".report h3")).toHaveText([
      lang === "en" ? "Why BehaviorGPT?" : "为什么是 BehaviorGPT？",
      "Omni Thinker",
      lang === "en" ? "Multimodal Parallel Generators" : "多模态并行生成器",
      "SeMoCo",
      "Ω-Steer",
      "Ω-Tracker",
      "Ω-Playground",
    ]);
    const covers = page.locator(".report img");
    await expect(covers).toHaveCount(7);
    for (const cover of await covers.all()) {
      await cover.scrollIntoViewIfNeeded();
      await expect.poll(() => cover.evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    }
    for (const slug of ["semoco"]) {
      const response = await page.goto("/" + lang + "/reports/" + slug + "/");
      expect(response?.status()).toBe(200);
      await expect(page.locator("h1")).toBeVisible();
    }
  }
  await page.locator(".locale").click();
  await expect(page).toHaveURL(/\/en\/reports\/semoco\/$/);
  await page.goto("/");
  await expect(page).toHaveURL(/\/en\/$/);
  await page.locator(".theme").click();
  const pref = await page.locator("html").getAttribute("data-theme");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", pref!);
});

test("mobile offline from the lab and without WebGPU", async ({
  page,
  baseURL,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "gpu", { value: undefined }),
  );
  await page.route("**/*", (route) =>
    route.request().url().startsWith(baseURL!)
      ? route.continue()
      : route.abort(),
  );
  for (const path of [
    "/zh/",
    "/zh/reports/behaviorgpt/",
    "/zh/reports/semoco/",
    "/zh/reports/omega-steer/",
    "/zh/reports/omega-tracker/",
    "/zh/reports/omega-playground/",
  ]) {
    await page.goto(path);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBeTruthy();
    await expect(page.locator("h1")).toBeVisible();
  }
  await expect(page.locator("#inspection .moments a")).toHaveCount(3);
});

test("SeMoCo offers two generated dance prompts", async ({page}) => {
  await page.goto("/en/reports/semoco/");
  await page.getByRole("button", {name:"Side steps and a turn"}).click();
  await expect(page.locator(".semstage video")).toHaveAttribute("src",/^\/semoco\/g1\/dance\.mp4\?v=[0-9a-f]{12}$/);
  await expect(page.locator("[data-prompt]")).toContainText("spins around");
});
