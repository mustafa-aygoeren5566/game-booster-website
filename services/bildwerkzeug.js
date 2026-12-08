// Bild-Werkzeug fuer das Banner oben: nur aktiv mit ?bild=1 in der Adresse.
// Ziehen = verschieben, Mausrad = groesser/kleiner. Werte werden unten angezeigt.
(()=>{
if(!/[?&]bild=1/.test(location.search))return;
const h=document.querySelector(".hero"); if(!h)return;
const img=new Image(); img.src="bilder/hero.webp";
let s=+(localStorage.bwS||1), x=+(localStorage.bwX||0), y=+(localStorage.bwY||0);
const box=document.createElement("div");
box.style.cssText="position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:9999;background:#15151bf2;border:1px solid #ff8a3d;border-radius:12px;padding:12px 16px;color:#fff;font:600 13px system-ui;display:flex;gap:14px;align-items:center;box-shadow:0 8px 30px #0008";
box.innerHTML=`<span>🖼️ Banner: <b>ziehen</b> = verschieben · <b>Mausrad</b> = Größe</span>
<label>Größe <input id="bw-s" type="range" min="40" max="250" style="vertical-align:middle"></label>
<code id="bw-v" style="background:#000;padding:4px 8px;border-radius:6px;color:#ffb36b"></code>
<button id="bw-k" style="background:#ff8a3d;border:0;border-radius:6px;padding:7px 12px;font-weight:800;cursor:pointer">Werte kopieren</button>
<button id="bw-r" style="background:#333;color:#fff;border:0;border-radius:6px;padding:7px 12px;cursor:pointer">Zurücksetzen</button>`;
document.body.appendChild(box);
const sl=box.querySelector("#bw-s"), v=box.querySelector("#bw-v");
const css=()=>`url(bilder/hero.webp) calc(100% + ${Math.round(x)}px) ${Math.round(y)}px/auto ${Math.round(s*100)}% no-repeat`;
function malen(){
  h.style.background=`linear-gradient(90deg,var(--bg) 0%,rgba(18,18,22,.55) 38%,transparent 60%),${css()},var(--bg)`;
  sl.value=Math.round(s*100); v.textContent=`x ${Math.round(x)} · y ${Math.round(y)} · ${Math.round(s*100)}%`;
  localStorage.bwS=s;localStorage.bwX=x;localStorage.bwY=y;
}
h.style.cursor="grab"; h.style.userSelect="none";
let zieh=null;
h.addEventListener("pointerdown",e=>{zieh={sx:e.clientX,sy:e.clientY,x,y};h.setPointerCapture(e.pointerId);h.style.cursor="grabbing"});
h.addEventListener("pointermove",e=>{if(!zieh)return;x=zieh.x+e.clientX-zieh.sx;y=zieh.y+e.clientY-zieh.sy;malen()});
h.addEventListener("pointerup",()=>{zieh=null;h.style.cursor="grab"});
h.addEventListener("wheel",e=>{e.preventDefault();s=Math.min(2.5,Math.max(.4,s*(e.deltaY<0?1.05:1/1.05)));malen()},{passive:false});
sl.oninput=()=>{s=sl.value/100;malen()};
box.querySelector("#bw-r").onclick=()=>{s=1;x=0;y=0;malen()};
box.querySelector("#bw-k").onclick=e=>{navigator.clipboard.writeText(css());e.target.textContent="Kopiert ✓";setTimeout(()=>e.target.textContent="Werte kopieren",1500)};
malen();
})();
