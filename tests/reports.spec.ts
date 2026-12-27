import { expect, test } from "@playwright/test";
test("all seven reports share one unified URL pattern across both languages", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  for (const lang of ["en", "zh"]) {
    await page.goto(`/${lang}/reports/`);
    const links = await page.locator(".report-grid>a").evaluateAll((nodes) =>
      nodes.map((node) => node.getAttribute("href")!),
    );
    expect(links).toHaveLength(7);
    for (const link of links) {
      expect(link).toMatch(new RegExp(`^/${lang}/reports/[a-z0-9-]+/$`));
      const response = await page.goto(link);
      expect(response?.status()).toBe(200);
      expect(await page.locator("html").getAttribute("lang")).toBe(lang === "en" ? "en" : "zh-CN");
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
    }
    await page.goto(`/${lang}/reports/omega-playground/`);
    await expect(page.locator("#inspection .moments a")).toHaveCount(3);
    await expect(page.locator(".articlebody details")).toHaveCount(0);
  }
  for (const legacy of ["/en/blog/", "/en/projects/semoco/", "/en/reports/joystick/", "/en/reports/supermimickit/"]) {
    expect((await page.goto(legacy))?.status()).toBe(404);
  }
});

test("SeMoCo report embeds the dance demo and preserves the pose when switching robot",async({page})=>{
  await page.goto("/en/reports/semoco/#demo");
  await expect(page.locator(".links a",{hasText:"Code"})).toHaveAttribute("href","https://github.com/OMEGA-i/SeMoCo");
  await expect(page.locator(".links a",{hasText:"Interactive demo"})).toHaveAttribute("href","/en/reports/semoco/#demo");
  const player=page.locator("[data-semoco]"),video=player.locator("video");
  await expect.poll(()=>video.evaluate(v=>v.readyState)).toBeGreaterThan(0);
  await video.evaluate(v=>{v.currentTime=.96});
  await expect.poll(()=>video.evaluate(v=>(v as HTMLVideoElement).currentTime)).toBeCloseTo(.96);
  await player.locator("[data-robot]").getByRole("radio",{name:"A3"}).check();
  await expect(video).toHaveAttribute("src",/^\/semoco\/a3\/rhythm\.mp4\?v=[0-9a-f]{12}$/);
  await expect.poll(()=>video.evaluate(v=>(v as HTMLVideoElement).currentTime)).toBeCloseTo(.96);
});
