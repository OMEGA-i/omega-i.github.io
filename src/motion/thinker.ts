const reduced = matchMedia("(prefers-reduced-motion: reduce)");

function mountDiagram(root: HTMLElement) {
  const kind = root.dataset.scheme!;
  const zh = root.querySelector<HTMLElement>(".panel")!.dataset.lang === "zh";
  const t = (en:string, cn:string) => zh ? cn : en;
  const stage = root.querySelector<HTMLElement>(".stage")!;
  const svg = stage.querySelector("svg")!;
  const play = root.querySelector<HTMLButtonElement>("[data-play]")!;
  const seek = root.querySelector<HTMLInputElement>("input")!;
  const label = root.querySelector<HTMLElement>("[data-label]")!;
  const all = (selector:string) => Array.from(stage.querySelectorAll<HTMLElement>(selector));
  const verify = kind === "verify";
  const options = root.querySelectorAll<HTMLButtonElement>("[data-count]");
  let active = false, running = !reduced.matches, frame = 0, last = 0;
  let time = running ? 0 : 0.99;
  let rows: HTMLElement[][] = [], labels: string[] = [];
  let phase = -1;
  const paths: SVGPathElement[] = [];
  const dots: SVGCircleElement[] = [];
  const clear = () => all(".lit,.pending,.stored,.concealed,.unverified,.confirmed,.rejected")
    .forEach(el=>el.classList.remove("lit","pending","stored","concealed","unverified","confirmed","rejected"));

  function setup() {
    clear();
    phase = -1;
    if (verify) {
      const draft = all("[data-case]:not([hidden]) .tokens span");
      const result = all("[data-case]:not([hidden]) .tokens strong");
      rows = [...draft.map(el=>[el]), draft, result, result];
      labels = [...draft.map((el,i)=>t("Draft ","起草 ")+(i+1)+" · "+el.textContent),
        t("Check all positions together","目标模型并行验证各位置"),
        result.length === 3 ? t("Reject “table” and discard the suffix","拒绝 table，丢弃后续草稿") : t("All candidates match","候选全部匹配"),
        t("Commit the verified prefix","提交已确认的前缀")];
    } else {
      rows = all(".diagram:not([hidden]) > .box, .diagram:not([hidden]) > .core, .diagram:not([hidden]) > .pair, [data-pass]:not([hidden]) .lane")
        .map(el=>el.matches(".pair") ? Array.from(el.children) as HTMLElement[] : [el]);
      if (kind==="loop") labels=[t("Save the common input x","保存公共输入 x"),
        ...rows.slice(1,-1).map((_,i)=>t("Apply θ · write KV ","复用 θ · 写入缓存 KV ")+(i+1)),
        t("Compute the next-token distribution","计算下一词元的概率分布")];
      else if (kind==="gate") labels=[t("Read h and m","读取 h 和 m"),t("Project the joint features","投影联合特征"),t("Compute both channel weights","计算两路通道权重"),t("Combine the two signals","融合两路信号")];
      else if (kind==="coc") labels=[t("Read ego scene cues & spoken turn","读取第一视角画面与口头指令"),t("Supervise causal chain (Alpamayo 2 Edge · training)","提供空间因果链监督（Alpamayo 2 Edge · 训练期）"),t("Distill constraint & route rationale into Omni Thinker","将身体约束与路径因果内化至 Omni Thinker"),t("Emit coordinated reply & action intent","联合输出口头回应与行动意图")];
      else labels=[t("Read three feature levels","读取三层特征"),t("Fuse the target features","融合目标模型特征"),t("Add token context","加入词元上下文"),t("Propose a token and reuse the draft state","提出候选词元，复用草稿状态")];
    }
    draw();
  }

  function connect(from:HTMLElement,to:HTMLElement, live=true, skip=false) {
    const bounds=stage.getBoundingClientRect(), a=from.getBoundingClientRect(), b=to.getBoundingClientRect();
    const x=a.left+a.width/2-bounds.left, end=b.left+b.width/2-bounds.left;
    const y=a.bottom-bounds.top+3, bottom=b.top-bounds.top-3;
    const path=document.createElementNS(svg.namespaceURI!,"path") as SVGPathElement;
    const dot=document.createElementNS(svg.namespaceURI!,"circle") as SVGCircleElement;
    const mid=(bottom+y)/2;
    path.setAttribute("d", "M"+x+" "+y+" C"+x+" "+mid+" "+end+" "+mid+" "+end+" "+bottom);
    if(skip) {
      const edge=Math.max(2,a.left-bounds.left-16);
      const start=a.top-bounds.top+a.height/2, endY=b.top-bounds.top+b.height/2;
      path.setAttribute("d",`M${a.left-bounds.left} ${start} H${edge} V${endY} H${b.left-bounds.left}`);
    }
    path.setAttribute("fill","none");
    const track=path.cloneNode() as SVGPathElement;
    track.setAttribute("stroke","currentColor");
    track.setAttribute("stroke-opacity","0.32");
    track.setAttribute("stroke-width","1.6");
    if(skip) track.setAttribute("stroke-dasharray","4 3");
    svg.append(track);
    if(!live) return;
    path.setAttribute("stroke","currentColor");
    path.setAttribute("stroke-width","2");
    path.setAttribute("pathLength","1");
    path.setAttribute("stroke-dasharray","1");
    dot.setAttribute("r","4");
    dot.setAttribute("fill","currentColor");
    svg.append(path,dot);
    paths.push(path); dots.push(dot);
  }

  function draw() {
    const p=time*rows.length, i=Math.min(rows.length-1,Math.floor(p));
    const f=Math.min(1,Math.max(0,(p-i-.32)/.63));
    if (i!==phase) {
      phase=i;
      clear();
      svg.replaceChildren(); paths.length=0; dots.length=0;
      label.textContent=(i+1)+" / "+rows.length+"　"+labels[i];
      if (verify) {
        const draft=rows[4], result=rows[5];
        draft.forEach((el,j)=>{
          el.classList.toggle("concealed",j>i);
          el.classList.toggle("unverified",i<5);
          el.classList.toggle("lit",i===j || i===4);
          el.classList.toggle("rejected",i>=5 && el.classList.contains("miss"));
          el.classList.toggle("confirmed",i>=5 && (result.length===4 || j<2));
        });
        result.forEach((el,j)=>{
          el.classList.toggle("concealed",i<5 || (i===5 && j===2 && result.length===3));
          el.classList.toggle("lit",i===6);
        });
        all("[data-case]:not([hidden]) p").forEach(el=>el.classList.toggle("concealed",i<6));
        if(i>=4) result.forEach((el,j)=>connect(draft[j],el,i===4));
      } else {
        rows.forEach((row,k)=>row.forEach(el=>{
          el.classList.toggle("lit",i===k);
          el.classList.toggle("pending",k>i);
          el.querySelector("code")?.classList.toggle("stored",k<i);
        }));
        for(let k=0;k<rows.length-1;k++){
          for(const a of rows[k]) for(const b of rows[k+1]) connect(a,b,k===i);
          if(kind==="loop" && k>0 && k<rows.length-2) connect(rows[0][0],rows[k+1][0],k===i,true);
        }
      }
    }
    paths.forEach((path,j)=>{
      path.style.strokeDashoffset=String(1-f);
      const point=path.getPointAtLength(path.getTotalLength()*f);
      dots[j].setAttribute("cx",String(point.x));
      dots[j].setAttribute("cy",String(point.y));
    });
    seek.value=String(Math.round(time*1000));
    seek.setAttribute("aria-valuetext",labels[i]);
  }

  function tick(now:number) {
    if(last) time=(time+Math.min(now-last,100)/(rows.length*(verify?950:1560)))%1;
    last=now; draw(); frame=requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame); last=0;
    play.textContent=running?t("Pause","暂停"):t("Play","播放");
    if(active && running && !document.hidden) frame=requestAnimationFrame(tick);
  }
  for(const button of options) button.onclick=()=>{
    const n=Number(button.dataset.count);
    options.forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
    all("[data-pass]").forEach(el=>el.hidden=Number(el.dataset.pass)>n);
    all("[data-case]").forEach(el=>el.hidden=Number(el.dataset.case)!==n);
    all("[data-coc]").forEach(el=>el.hidden=Number(el.dataset.coc)!==n);
    time=running?0:.99; setup(); sync();
  };
  play.onclick=()=>{running=!running;sync()};
  seek.oninput=()=>{running=false;time=Number(seek.value)/1000;draw();sync()};
  root.querySelector<HTMLButtonElement>("[data-step]")!.onclick=()=>{
    running=false;time=((phase+1)%rows.length+.1)/rows.length; draw();sync();
  };
  root.querySelector<HTMLElement>(".transport")!.hidden=false;
  setup();sync();
  new ResizeObserver(()=>{phase=-1;draw()}).observe(stage);
  new IntersectionObserver(([entry])=>{active=entry.isIntersecting;sync()},{threshold:.15}).observe(root);
  document.addEventListener("visibilitychange",sync);
  reduced.addEventListener("change",()=>{if(reduced.matches){running=false;time=.99;draw();sync()}});
}

document.querySelectorAll<HTMLElement>("[data-scheme]").forEach(mountDiagram);
