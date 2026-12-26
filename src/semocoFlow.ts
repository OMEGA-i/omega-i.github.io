for(const root of document.querySelectorAll<HTMLElement>("[data-flow-demo]")){
  const labels:string[]=JSON.parse(root.dataset.labels!);
  const play=root.querySelector<HTMLButtonElement>("[data-play]")!;
  const seek=root.querySelector<HTMLInputElement>("input")!;
  const tokens=root.querySelectorAll(".tokens span");
  const paths=root.querySelectorAll<SVGPathElement>("[data-part]");
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  let running=!reduced.matches,visible=false,last=0,frame=0,time=running?0:1,previous=-1;
  // Deterministic example curves allow exact replay when scrubbing.
  const curves=Array.from({length:33},(_,step)=>Array.from(paths,(_,part)=>
    Array.from({length:81},(_,j)=>{
      const x=j/80, phase=x*10+part*.8;
      const noise=14*Math.sin(843.41*Math.cos(j*32+part*86));
      const signal=9*Math.sin(phase)+5*Math.cos(phase*1.5+part);
      const y=18+noise*(1-step/32)+signal*step/32;
      return (j?"L":"M")+j*5+" "+y.toFixed(2);
    }).join(" ")));
  function draw(){
    const tick=Math.min(42,Math.floor(time*48));
    seek.value=String(Math.round(time*1000));
    if(tick===previous)return;
    previous=tick;
    const step=Math.min(32,Math.max(0,tick-9));
    tokens.forEach((el,i)=>el.classList.toggle("on",i<tick));
    paths.forEach((path,i)=>path.setAttribute("d",curves[step][i]));
    root.querySelector("output")!.textContent=step+" / 32";
    root.querySelector(".decode")!.classList.toggle("on",tick===42);
    const label=labels[tick<9?0:tick<42?1:2];
    root.querySelector("[data-label]")!.textContent=label;
    seek.setAttribute("aria-valuetext",label+" · "+step+"/32");
  }
  function animate(now:number){
    if(last)time=(time+Math.min(100,now-last)/12000)%1;
    last=now;draw();frame=requestAnimationFrame(animate);
  }
  function update(){
    cancelAnimationFrame(frame);last=0;draw();
    play.textContent=running?play.dataset.on!:play.dataset.off!;
    if(running&&visible&&!document.hidden)frame=requestAnimationFrame(animate);
  }
  root.querySelector<HTMLElement>(".controls")!.hidden=false;
  play.onclick=()=>{running=!running;update()};
  seek.oninput=()=>{running=false;time=Number(seek.value)/1000;update()};
  root.querySelector<HTMLButtonElement>("[data-step]")!.onclick=()=>{
    running=false;time=((previous+1)%43+.1)/48;update();
  };
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()},{threshold:.15}).observe(root);
  reduced.addEventListener("change",()=>{if(reduced.matches){running=false;time=1;update()}});
  document.addEventListener("visibilitychange",update);
  update();
}
export {};
