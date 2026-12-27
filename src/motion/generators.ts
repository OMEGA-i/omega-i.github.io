function animateGenerators(root: HTMLElement) {
  const labels: string[] = JSON.parse(root.dataset.labels!);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const play = root.querySelector<HTMLButtonElement>("[data-play]")!;
  const slider = root.querySelector<HTMLInputElement>("input")!;
  const readout = root.querySelector<HTMLElement>("[data-label]")!;
  const first = root.querySelector<HTMLElement>(".down i")!;
  const signals = root.querySelectorAll<SVGGElement>(".pulse");
  const endpoints = [100, 300, 460, 540];
  let progress = reduced.matches ? 1 : 0;
  let running = !reduced.matches, visible = false;
  let frame = 0, previous = 0;
  const clamp = (n:number) => Math.max(0,Math.min(1,n));

  function draw() {
    const phase = Math.min(3, Math.floor(progress * 4));
    const f = progress * 4 - phase;
    if (root.dataset.phase !== String(phase)) {
      root.dataset.phase = String(phase);
      readout.textContent = (phase+1)+" / 4　"+labels[phase];
      slider.setAttribute("aria-valuetext",labels[phase]);
    }
    slider.value = String(Math.round(progress * 1000));
    first.style.opacity = phase === 0 ? "1" : "0";
    first.style.top = (clamp((f-.15)/.8)*100)+"%";

    // Split the shared signal at the junction. Synchronize arrival despite unequal paths.
    signals.forEach((signal,i)=>{
      const camera = i===3;
      const split = clamp((f-.25)/.75);
      let x = endpoints[i], y = 0;
      if (phase===1 && !camera) {
        x = 300 + (x-300)*split;
        y = 21*clamp(f/.25);
      } else if (phase===2) {
        const start = camera ? 0 : 21;
        y = start+(52-start)*clamp(f/.92);
      }
      const show = phase===2 || (phase===1 && !camera && (i===1 || split>0));
      signal.setAttribute("opacity",show?"1":"0");
      signal.setAttribute("transform","translate("+x+" "+y+")");
    });
  }
  function tick(now:number) {
    if(previous) progress = (progress + Math.min(now-previous,100)/8000)%1;
    previous=now;
    draw();
    frame=requestAnimationFrame(tick);
  }
  function update() {
    cancelAnimationFrame(frame);
    previous=0;
    play.textContent=running?play.dataset.stop!:play.dataset.start!;
    draw();
    if(running && visible && !document.hidden) frame=requestAnimationFrame(tick);
  }
  play.onclick=()=>{running=!running; update()};
  slider.oninput=()=>{running=false; progress=Number(slider.value)/1000; update()};
  root.querySelector<HTMLButtonElement>("[data-step]")!.onclick=()=>{
    running=false;
    progress=((Number(root.dataset.phase)+1)%4+.7)/4;
    update();
  };
  root.querySelector<HTMLElement>(".transport")!.hidden=false;
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    update();
  },{threshold:.15}).observe(root);
  document.addEventListener("visibilitychange",update);
  reduced.addEventListener("change",()=>{
    if(reduced.matches){running=false;progress=1;update()}
  });
  update();
}

document.querySelectorAll<HTMLElement>("[data-generators]").forEach(animateGenerators);
