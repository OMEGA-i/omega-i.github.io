import manifest from "../public/joystick/samples.json";

for(const root of document.querySelectorAll<HTMLElement>("[data-walk]")){
  const get=(s:string)=>root.querySelector<HTMLElement>(s)!;
  const play=get("[data-toggle]"), seek=root.querySelector("input")!;
  const buttons=root.querySelectorAll<HTMLButtonElement>("[data-sample]");
  const bones=root.querySelectorAll<SVGLineElement>("[data-bone]");
  const joints=root.querySelectorAll<SVGCircleElement>("[data-joint]");
  const reduce=matchMedia("(prefers-reduced-motion: reduce)");
  let running=!reduce.matches,visible=false,raf=0,start=0,index=0,request=0;
  let data:Int16Array|undefined;
  const stride=manifest.parents.length*3;
  let trace:string[]=[];
  function draw(n:number){
    if(!data)return;
    index=n;
    const p=data,offset=n*stride;
    const points=manifest.parents.map((_,j)=>{
      const k=offset+j*3,x=p[k]-p[offset],y=p[k+1]-p[offset+1];
      return [120+.11*x-.073*y,213-.132*p[k+2]-.022*x-.032*y];
    });
    joints.forEach((el,j)=>{
      el.setAttribute("cx",String(points[j][0]));
      el.setAttribute("cy",String(points[j][1]));
    });
    bones.forEach(el=>{
      const j=Number(el.dataset.bone);
      const [x,y]=points[manifest.parents[j]];
      el.setAttribute("x1",String(x));el.setAttribute("y1",String(y));
      el.setAttribute("x2",String(points[j][0]));el.setAttribute("y2",String(points[j][1]));
    });
    get("[data-trace]").setAttribute("d","M"+trace.slice(0,n+1).join(" L"));
    const [cx,cy]=trace[n].split(" ");
    get("[data-root]").setAttribute("cx",cx);get("[data-root]").setAttribute("cy",cy);
    seek.value=String(n);
    get("output").textContent=(n/manifest.fps).toFixed(2)+" s";
  }
  function tick(now:number){
    const n=Math.floor((now-start)*manifest.fps/1000)%trace.length;
    if(n>=0 && n!==index)draw(n);
    raf=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(raf);
    play.textContent=running?play.dataset.stop!:play.dataset.start!;
    start=performance.now()-index*1000/manifest.fps;
    if(data&&running&&visible&&!document.hidden)raf=requestAnimationFrame(tick);
  }
  async function load(id:string){
    const ticket=++request;
    const sample=manifest.samples.find(s=>s.id===id)!;
    try{
      const res=await fetch("/joystick/"+sample.id+".bin");
      const bytes=await res.arrayBuffer();
      if(ticket!==request)return;
      if(!res.ok||bytes.byteLength!==sample.frames*stride*2)throw Error("Invalid clip");
      const p=new Int16Array(bytes);
      data=p;
      buttons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.sample===id)));
      const [vx,vy]=sample.velocity;
      get("[data-vector]").textContent=vx.toFixed(2)+" / "+vy.toFixed(2);
      const scale=64*(sample.frames-1)/manifest.fps;
      get("[data-goal]").setAttribute("d","M120 166 l"+(-vy*scale)+" "+(-vx*scale));
      trace=Array.from({length:sample.frames},(_,i)=>
        (120-(p[i*stride+1]-p[1])*.064)+" "+(166-(p[i*stride]-p[0])*.064));
      seek.max=String(sample.frames-1);
      get("[data-error]").hidden=true;
      draw(running?0:Math.min(index||30,sample.frames-1));sync();
    }catch{if(ticket===request)get("[data-error]").hidden=false}
  }
  buttons.forEach(b=>b.onclick=()=>void load(b.dataset.sample!));
  play.onclick=()=>{running=!running;sync()};
  seek.oninput=()=>{running=false;draw(Number(seek.value));sync()};
  get("[data-next]").onclick=()=>{if(data){running=false;draw((index+1)%trace.length);sync()}};
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(root);
  document.addEventListener("visibilitychange",sync);
  reduce.addEventListener("change",()=>{if(reduce.matches){running=false;sync()}});
  void load("diagonal");
}
