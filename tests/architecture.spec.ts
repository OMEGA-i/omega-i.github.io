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

test("Omni Thinker shows both stages and interactive diagrams in one report", async ({page})=>{
  for (const lang of ["en","zh"]) {
    await page.setViewportSize({width:375,height:812});
    await page.goto(`/${lang}/reports/omni-thinker/`);
    await expect(page.locator(".articlebody section")).toHaveCount(2);
    await expect(page.locator("[data-scheme]")).toHaveCount(4);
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
    for(const [i,time] of [16,26,34].entries()){
      await page.locator("[data-time]").nth(i).click();
      await expect.poll(()=>page.locator("video").evaluate(v=>v.currentTime)).toBeGreaterThanOrEqual(time);
      await expect(page.locator("dl").nth(i)).toBeVisible();
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(375);
    await page.locator(".sequence a").last().click();
    await expect(page).toHaveURL(new RegExp("/blog/codec-and-generation/$"));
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
    await page.goto(`/${lang}/blog/codec-and-generation/`);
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
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(375);
  }
});

test("Joystick report shows reference clips and the original interactive demo",async({page})=>{
  for(const lang of ["en","zh"]){
    await page.setViewportSize({width:lang==="en"?375:1200,height:850});
    await page.goto(`/${lang}/reports/joystick/`);
    const film=page.locator("[data-studio-film]");
    for(const i of [1,2,3,4,0]){
      await film.locator("[data-shot]").nth(i).click();
      await expect.poll(()=>film.locator("video").evaluate(v=>Math.floor(v.currentTime/2.4))).toBe(i);
    }
    await expect.poll(()=>film.locator("video").evaluate(v=>v.duration)).toBe(12);
    const chart=page.locator("[data-walk]");
    await chart.scrollIntoViewIfNeeded();
    await expect(chart.locator("[data-trace]")).toHaveAttribute("d",/^M/);
    await chart.locator("input").fill("20");
    await chart.locator("[data-next]").click();
    await expect(chart.locator("output")).toHaveText("0.84 s");
    for(const name of ["forward","left","idle","backward","diagonal"]){
      const button=chart.locator(`[data-sample="${name}"]`);
      await button.click();
      await expect(button).toHaveAttribute("aria-pressed","true");
    }
    await chart.locator("input").fill("59");
    await expect(chart.locator("output")).toHaveText("2.36 s");
    await expect(chart.locator("[data-joint]")).toHaveCount(30);
    await page.locator("[data-preset]").selectOption("backward");
    await expect(page.locator("[data-status]")).toContainText("-0.3 / 0");
    await page.locator("[data-joystick] [data-frame]").fill("50");
    await expect(page.locator("[data-joystick] [data-time]")).toHaveText("2.00 s");
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(page.viewportSize()!.width);
  }
});
