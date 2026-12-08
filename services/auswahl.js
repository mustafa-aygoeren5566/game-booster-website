// Eigenes Dropdown fuer den Suchbereich (ersetzt das System-Select optisch; das <select> bleibt fuer die Logik).
(()=>{
const s=document.getElementById("q-art");if(!s)return;
const w=document.createElement("div");w.className="qa";
const b=document.createElement("button");b.type="button";b.className="qa-btn";b.setAttribute("aria-haspopup","listbox");
const m=document.createElement("div");m.className="qa-menu";m.setAttribute("role","listbox");
const txt=()=>b.innerHTML=`<span>${s.options[s.selectedIndex].text}</span><svg viewBox="0 0 10 6"><path d="M0 0l5 6 5-6z" fill="currentColor"/></svg>`;
[...s.options].forEach(o=>{const i=document.createElement("button");i.type="button";i.className="qa-opt";i.textContent=o.text;i.dataset.v=o.value;
 i.onclick=e=>{e.preventDefault();s.value=o.value;txt();zu();s.dispatchEvent(new Event("change"))};m.appendChild(i)});
const zu=()=>w.classList.remove("auf");
b.onclick=e=>{e.preventDefault();e.stopPropagation();w.classList.toggle("auf");m.querySelectorAll(".qa-opt").forEach(i=>i.classList.toggle("akt",i.dataset.v===s.value))};
document.addEventListener("click",e=>{if(!w.contains(e.target))zu()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")zu()});
s.style.display="none";s.after(w);w.append(b,m);txt();
})();
