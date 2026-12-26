import { expect, test } from "@playwright/test";
test("both research features have both languages and the legacy turn link reaches the case study", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  for (const lang of ["en", "zh"]) {
    await page.goto(`/${lang}/blog/`);
    const links = await page.locator(".journal>a").evaluateAll((nodes) =>
      nodes.map((node) => node.getAttribute("href")!),
    );
    expect(links).toHaveLength(3);
    for (const link of links) {
      const response = await page.goto(link);
      expect(response?.status()).toBe(200);
      expect(await page.locator("html").getAttribute("lang")).toBe(lang === "en" ? "en" : "zh-CN");
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
    }
    await page.goto(`/${lang}/blog/one-rollout-three-views/`);
    await expect(page).toHaveURL(new RegExp("/simulation-data/#turn$"));
    await expect(page.locator("#inspection .moments a")).toHaveCount(3);
    await expect(page.locator(".articlebody details")).toHaveCount(0);
  }
});

test("SeMoCo links the merged release and preserves the pose when switching robot",async({page})=>{
  await page.goto("/en/projects/semoco/");
  await expect(page.getByRole("link",{name:"SeMoCo · GitHub ↗"})).toHaveAttribute("href","https://github.com/OMEGA-i/SeMoCo");
  const player=page.locator("[data-semoco]"),video=player.locator("video");
  await expect.poll(()=>video.evaluate(v=>v.readyState)).toBeGreaterThan(0);
  await video.evaluate(v=>{v.currentTime=.96});
  await expect.poll(()=>video.evaluate(v=>(v as HTMLVideoElement).currentTime)).toBeCloseTo(.96);
  await player.locator("[data-robot]").getByRole("radio",{name:"A3"}).check();
  await expect(video).toHaveAttribute("src",/^\/phrases\/a3\/rhythm\.mp4\?v=[0-9a-f]{12}$/);
  await expect.poll(()=>video.evaluate(v=>(v as HTMLVideoElement).currentTime)).toBeCloseTo(.96);
});
