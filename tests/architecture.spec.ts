import { expect, test } from "@playwright/test";

for (const lang of ["en", "zh"]) {
  test(`Report 01 introduces behavior modeling and leads to Omni Thinker (${lang})`, async ({page}) => {
    await page.goto(`/${lang}/`);
    await expect(page.locator("#reports article")).toHaveCount(7);
    await page.locator(".report .resources a").first().click();
    const article = page.locator("article");
    await expect(article.locator(".deck")).toHaveText(lang === "en"
      ? "Behavior is the language of embodied intelligence."
      : "行为是具身智能的语言。");
    await expect(article).toContainText("Omni Thinker");
    await expect(article.locator(".arch-node")).toHaveCount(4);
    await expect(article).toContainText("WBC");
    await expect(article).toContainText(lang === "en" ? "Speech · Motion · Video" : "语音 · 动作 · 视频");
    await expect(article.locator(".spec-list, .metrics-strip")).toHaveCount(0);
    await page.locator(".sequence a").last().click();
    await expect(page.locator("h1")).toHaveText("Omni Thinker");
  });
}

test("Omni Thinker shows all three stages and interactive diagrams in one report", async ({page})=>{
  for (const lang of ["en","zh"]) {
    await page.setViewportSize({width:375,height:812});
    await page.goto(`/${lang}/reports/omni-thinker/`);
    await expect(page.locator(".articlebody section")).toHaveCount(3);
    await expect(page.locator("[data-scheme]")).toHaveCount(5);
    for (const n of [1,3,2]) {
      await page.locator(`[data-scheme=loop] [data-count="${n}"]`).click();
      await expect(page.locator("[data-pass]:visible")).toHaveCount(n);
    }
    for (const n of [0,1]) {
      await page.locator(`[data-scheme=verify] [data-count="${n}"]`).click();
      await expect(page.locator(`[data-case="${n}"]`)).toBeVisible();
      const slider=page.locator("[data-scheme=verify] input");
      await slider.press("End");
      await expect(page.locator(".miss:visible")).toHaveCount(n);
    }
    for (const n of [1,0]) {
      await page.locator(`[data-scheme=coc] [data-count="${n}"]`).click();
      await expect(page.locator(`[data-coc="${n}"]`)).toBeVisible();
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(375);
  }
});

test("diagram controls respect reduced motion and support playback",async({page})=>{
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("/en/reports/omni-thinker/");
  for(const fig of await page.locator("[data-scheme]").all()){
    const play=fig.locator("[data-play]");
    await expect(play).toHaveText("Play");
    await fig.locator("[data-step]").click();
    await expect(fig.locator("[data-label]")).toContainText("1 /");
    await play.click();
    await expect.poll(async()=>Number(await fig.locator("input").inputValue())).toBeGreaterThan(50);
    await play.click();
    await expect(play).toHaveText("Play");
  }
});

test("Report 03 connects the Thinker to SeMoCo and synchronizes the film",async({page})=>{
  for(const lang of ["en","zh"]){
    await page.setViewportSize({width:375,height:812});
    await page.goto(`/${lang}/reports/omni-thinker/`);
    await page.locator(".sequence a").last().click();
    await expect(page).toHaveURL(new RegExp("/multimodal-parallel-generators/$"));
    await expect(page.locator(".articlebody h3")).toHaveCount(3);
    for(const [i,time] of [24,34,42].entries()){
      await page.locator("[data-time]").nth(i).click();
      await expect.poll(()=>page.locator("video").evaluate(v=>v.currentTime)).toBeGreaterThanOrEqual(time);
      await expect(page.locator("dl").nth(i)).toBeVisible();
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(375);
    await page.locator(".sequence a").last().click();
    await expect(page).toHaveURL(new RegExp("/reports/semoco/$"));
  }
});

test("generator animation routes intent to three branches and camera history to video only",async({page})=>{
  for(const lang of ["en","zh"]){
    await page.setViewportSize({width:lang==="zh"?920:375,height:820});
    await page.emulateMedia({reducedMotion:"reduce"});
    await page.goto(`/${lang}/reports/multimodal-parallel-generators/`);
    const fig=page.locator("[data-generators]");
    await expect(fig).toHaveAttribute("data-phase","3");
    const step=fig.locator("[data-step]");
    await step.click();
    await step.click();
    await expect(fig.locator('.pulse[opacity="1"]')).toHaveCount(3);
    await expect(fig.locator(".camera")).toHaveAttribute("opacity","0");
    await step.click();
    await expect(fig.locator('.pulse[opacity="1"]')).toHaveCount(4);
    await expect(fig.locator(".camera")).toHaveAttribute("transform",/^translate\(540 /);
    await fig.locator("input").press("Home");
    await expect(fig).toHaveAttribute("data-phase","0");
    await fig.locator("[data-play]").click();
    await expect.poll(async()=>Number(await fig.locator("input").inputValue())).toBeGreaterThan(15);
    await fig.locator("[data-play]").click();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(page.viewportSize()!.width);
  }
});

test("SeMoCo plans tokens before updating all six tracks",async({page})=>{
  for(const lang of ["zh","en"]){
    await page.setViewportSize({width:375,height:812});
    await page.goto(`/${lang}/reports/semoco/`);
    const fig=page.locator("[data-flow-demo]");
    const slider=fig.locator("input");
    await slider.press("Home");
    await fig.locator("[data-step]").click();
    await expect(fig.locator(".tokens .on")).toHaveCount(1);
    await slider.fill("530");
    await expect(fig.locator(".tokens .on")).toHaveCount(9);
    await expect(fig.locator("output")).toHaveText("16 / 32");
    await expect(fig.locator("[data-part][d]")).toHaveCount(6);
    await slider.press("End");
    await expect(fig.locator(".decode.on")).toBeVisible();
    await expect(page.locator(".breadcrumb")).toContainText("04 ·");
    await expect(page.locator("table.benchmarks tbody tr")).toHaveCount(2);
    await expect(page.locator("table.benchmarks")).toContainText("0.0124");
    await expect(page.locator("table.benchmarks")).toContainText("0.0327");
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(375);
  }
});

test("Ω-Tracker and Ω-Playground present cross-embodiment results and close the series loop", async ({page})=>{
  for (const lang of ["en","zh"]) {
    await page.setViewportSize({width:375,height:812});
    await page.goto(`/${lang}/reports/omega-tracker/`);
    await expect(page.locator(".breadcrumb")).toContainText("06 ·");
    await expect(page.locator("table.courses tbody tr")).toHaveCount(4);
    const trackerFilm = page.locator("[data-physical-film]");
    await expect(trackerFilm.locator("[data-shot]")).toHaveCount(4);
    await trackerFilm.locator("[data-shot]").nth(2).click();
    await expect(trackerFilm.locator("[data-shot]").nth(2)).toHaveAttribute("aria-pressed","true");
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(375);
    await page.locator(".sequence a").last().click();
    await expect(page).toHaveURL(new RegExp(`/${lang}/reports/omega-playground/$`));
    await expect(page.locator(".breadcrumb")).toContainText("07 ·");
    await expect(page.locator("table.runs tbody tr")).toHaveCount(2);
    const patrolFilm = page.locator("[data-physical-film]");
    await expect(patrolFilm.locator("[data-shot]")).toHaveCount(4);
    await patrolFilm.locator("[data-shot]").nth(1).click();
    await expect(patrolFilm.locator("[data-shot]").nth(1)).toHaveAttribute("aria-pressed","true");
    await expect(page.locator("#flywheel")).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(375);
    await page.locator(".sequence .seq-left a").last().click();
    await expect(page).toHaveURL(new RegExp(`/${lang}/reports/omega-tracker/$`));
  }
});

test("Ω-Steer report links to one standalone demo",async({page})=>{
  for(const lang of ["en","zh"]){
    await page.setViewportSize({width:lang==="en"?375:1200,height:850});
    await page.goto(`/${lang}/reports/omega-steer/`);
    const film=page.locator("[data-studio-film]");
    for(const i of [1,2,3,4,0]){
      await film.locator("[data-shot]").nth(i).click();
      await expect.poll(()=>film.locator("video").evaluate(v=>Math.floor(v.currentTime/2.4))).toBe(i);
    }
    await expect.poll(()=>film.locator("video").evaluate(v=>v.duration)).toBe(12);
    await expect(page.locator("[data-walk],[data-joystick]")).toHaveCount(0);
    const target="https://omega-i.github.io/OmegaSteer/"+(lang==="zh"?"zh/":"");
    await expect(page.locator('a[href="'+target+'"]')).toHaveCount(1);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(page.viewportSize()!.width);
  }
});
