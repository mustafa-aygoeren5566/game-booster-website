// Bild-Werkzeug: nur aktiv mit ?bild=1 in der Adresse.
// Banner oben und Produktbilder (Karten + Produktseite): ziehen = verschieben, Mausrad = Zoom.
(()=>{
if(!/[?&]bild=1/.test(location.search))return;
const h=document.querySelector(".hero");
let s=+(localStorage.bwS||1), x=+(localStorage.bwX||0), y=+(localStorage.bwY||0);
const P=()=>{try{return JSON.parse(localStorage.bwP||"{}")}catch(e){return{}}};
let ziel=null; // null = Banner, sonst <img class="fb">

const box=document.createElement("div");
box.style.cssText="position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:9999;background:#15151bf2;border:1px solid #ff8a3d;border-radius:12px;padding:12px 16px;color:#fff;font:600 13px system-ui;display:flex;flex-wrap:wrap;gap:12px;align-items:center;max-width:96vw;box-shadow:0 8px 30px #0008";
box.innerHTML=`<span style="white-space:nowrap">🖼️ <b id="bw-n">Banner</b></span>
<span style="opacity:.7;white-space:nowrap">Bild anklicken · ziehen = verschieben · Mausrad = Zoom</span>
<label style="white-space:nowrap">Zoom <input id="bw-s" type="range" min="40" max="300" style="vertical-align:middle"></label>
<code id="bw-v" style="background:#000;padding:4px 8px;border-radius:6px;color:#ffb36b;white-space:nowrap"></code>
<button id="bw-k" style="background:#ff8a3d;border:0;border-radius:6px;padding:7px 12px;font-weight:800;cursor:pointer">Werte kopieren</button>
<button id="bw-r" style="background:#333;color:#fff;border:0;border-radius:6px;padding:7px 12px;cursor:pointer">Zurücksetzen</button>`;
document.body.appendChild(box);
const $=i=>box.querySelector(i), sl=$("#bw-s"), v=$("#bw-v");

const heroCss=()=>`url(bilder/hero.webp) calc(100% + ${Math.round(x)}px) ${Math.round(y)}px/auto ${Math.round(s*100)}% no-repeat`;
const key=im=>im.dataset.p+"|"+im.dataset.u;
const pos=im=>P()[key(im)]||(window.fbPos?fbPos(im.dataset.p,im.dataset.u):[50,50,1]);
function setzePos(im,p){
  const a=P();a[key(im)]=p;localStorage.bwP=JSON.stringify(a);
  document.querySelectorAll("img.fb").forEach(o=>{if(key(o)===key(im))anwenden(o,p)});
}
const anwenden=(im,[px,py,z])=>{im.style.objectPosition=`${px}% ${py}%`;im.style.transform=`scale(${z})`;im.style.transformOrigin=`${px}% ${py}%`};

function anzeige(){
  if(!ziel){
    if(h)h.style.background=`linear-gradient(90deg,var(--bg) 0%,rgba(18,18,22,.55) 38%,transparent 60%),${heroCss()},var(--bg)`;
    $("#bw-n").textContent="Banner oben"; sl.value=Math.round(s*100);
    v.textContent=`x ${Math.round(x)} · y ${Math.round(y)} · ${Math.round(s*100)}%`;
    localStorage.bwS=s;localStorage.bwX=x;localStorage.bwY=y;
  }else{
    const [px,py,z]=pos(ziel);
    $("#bw-n").textContent=ziel.dataset.p+" – "+ziel.dataset.u.split("/").pop();
    sl.value=Math.round(z*100); v.textContent=`x ${Math.round(px)}% · y ${Math.round(py)}% · ${Math.round(z*100)}%`;
  }
  document.querySelectorAll("img.fb").forEach(o=>o.style.outline=o===ziel?"3px solid #ff8a3d":"");
}

// Klick auf Produktbild waehlt es aus (Link-Klick wird im Werkzeug-Modus gestoppt)
document.addEventListener("click",e=>{
  const im=e.target.closest(".pc-bild,.pd-bild")?.querySelector("img.fb");
  if(im){e.preventDefault();e.stopPropagation();ziel=im;anzeige()}
  else if(h&&h.contains(e.target)){ziel=null;anzeige()}
},true);

let zieh=null;
document.addEventListener("pointerdown",e=>{
  const im=e.target.closest(".pc-bild,.pd-bild")?.querySelector("img.fb");
  if(im){ziel=im;const r=im.getBoundingClientRect();zieh={sx:e.clientX,sy:e.clientY,p:pos(im),w:r.width,h:r.height};anzeige();e.preventDefault();return}
  if(h&&h.contains(e.target)&&!e.target.closest("a,button,input")){ziel=null;zieh={sx:e.clientX,sy:e.clientY,x,y};anzeige();e.preventDefault()}
});
document.addEventListener("pointermove",e=>{
  if(!zieh)return;
  const dx=e.clientX-zieh.sx, dy=e.clientY-zieh.sy;
  if(!ziel){x=zieh.x+dx;y=zieh.y+dy;anzeige();return}
  const [px,py,z]=zieh.p;
  const nx=Math.min(100,Math.max(0,px-dx/zieh.w*100/z)), ny=Math.min(100,Math.max(0,py-dy/zieh.h*100/z));
  setzePos(ziel,[Math.round(nx*10)/10,Math.round(ny*10)/10,z]);anzeige();
});
document.addEventListener("pointerup",()=>zieh=null);
document.addEventListener("wheel",e=>{
  const im=e.target.closest(".pc-bild,.pd-bild")?.querySelector("img.fb");
  const f=e.deltaY<0?1.05:1/1.05;
  if(im){e.preventDefault();ziel=im;const [px,py,z]=pos(im);setzePos(im,[px,py,Math.round(Math.min(3,Math.max(1,z*f))*100)/100]);anzeige();return}
  if(h&&h.contains(e.target)){e.preventDefault();ziel=null;s=Math.min(2.5,Math.max(.4,s*f));anzeige()}
},{passive:false});
sl.oninput=()=>{if(!ziel){s=sl.value/100}else{const [px,py]=pos(ziel);setzePos(ziel,[px,py,Math.max(1,sl.value/100)])}anzeige()};
$("#bw-r").onclick=()=>{if(!ziel){s=1;x=0;y=0}else setzePos(ziel,[50,50,1]);anzeige()};
$("#bw-k").onclick=e=>{
  const a=P();
  const t=`Banner: ${heroCss()}\nProduktbilder: ${JSON.stringify(a)}`;
  navigator.clipboard.writeText(t);e.target.textContent="Kopiert ✓";setTimeout(()=>e.target.textContent="Werte kopieren",1500)};
new MutationObserver(m=>{if(m.every(r=>box.contains(r.target)))return;if(ziel&&!document.contains(ziel))ziel=null;anzeige()}).observe(document.body,{childList:true,subtree:true});
anzeige();
})();
