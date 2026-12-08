
// Produkte: [Name, Preise [Laufzeit, Preis], unterstuetzt, Status]
// Status: online | update | test | offline  (Anbieter-Produkte werden vom Status-Waechter ueber status.json ueberschrieben)
const SPIELE=[
 {spiel:"Rob Run", produkte:[
  ["Fecurity – Rob Run",[["Tag","5,99 €"],["7 Tage","18,99 €"],["30 Tage","36,99 €"]],"Windows 10 & Windows 11","online"],
  ["Ancient – Rob Run",[["Tag","5,49 €"],["7 Tage","18,99 €"],["30 Tage","36,99 €"]],"Windows 10 & Windows 11","online"],
  ["Dullwave – Rob Run",[["Tag","5,99 €"],["3 Tage","10,49 €"],["7 Tage","20,49 €"],["30 Tage","34,99 €"]],"Windows 10 & Windows 11","online"],
  ["Pussycat – Rob Run",[["Tag","5,99 €"],["7 Tage","22,49 €"],["30 Tage","36,99 €"]],"Windows 10 & Windows 11","online"],
  ["Arcane – Rob Run",[["Tag","4,49 €"],["3 Tage","8,99 €"],["7 Tage","19,99 €"],["30 Tage","38,99 €"]],"Windows 10 & Windows 11","online"],
  ["Ghost – Rob Run",[["Tag","3,99 €"],["7 Tage","15,49 €"],["30 Tage","28,99 €"]],"Windows 10 & Windows 11","online"],
  ["Phoenix Internal – Rob Run",[["Tag","3,99 €"],["7 Tage","13,49 €"],["30 Tage","26,99 €"]],"Windows 10 & Windows 11","online"],
  ["Phoenix External – Rob Run",[["Tag","3,49 €"],["7 Tage","12,49 €"],["30 Tage","25,49 €"]],"Windows 10 & Windows 11","online"],
 ]},
 {spiel:"Fortnite", produkte:[
  ["Fecurity – Fortnite",[["Tag","8,99 €"],["7 Tage","33,49 €"],["30 Tage","71,99 €"]],"Windows 10 & Windows 11","update","FECFN"],
  ["Ancient – Fortnite",[["Tag","4,49 €"],["7 Tage","22,49 €"],["30 Tage","44,49 €"]],"Windows 10 & Windows 11","update","ANCFN"],
  ["Dullwave – Fortnite",[["Tag","5,99 €"],["3 Tage","11,49 €"],["7 Tage","19,99 €"],["30 Tage","38,99 €"]],"Windows 10 & Windows 11","update","DWFN"],
  ["Arcane – Fortnite",[["Tag","5,99 €"],["3 Tage","13,49 €"],["7 Tage","22,49 €"],["30 Tage","44,49 €"]],"Windows 10 & Windows 11","update","ARCFNITE"],
  ["Ghost – Fortnite",[["Tag","4,49 €"],["7 Tage","13,99 €"],["30 Tage","24,99 €"]],"Windows 10 & Windows 11","update","GHSFNE1D"],
 ]},
 {spiel:"Spoofer", produkte:[
  ["Reported Spoofer",[["15 Tage","29,49 €"],["30 Tage","44,49 €"],["90 Tage","104,99 €"],["365 Tage","284,99 €"]],"Windows 10 & Windows 11","online"],
 ]},
];
const ICON={
 online:'<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="7" fill="currentColor"/><path d="M4.9 8.2l2 2 4.2-4.3" fill="none" stroke="#173d28" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 offline:'<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="7" fill="currentColor"/><path d="M5.6 5.6l4.8 4.8M10.4 5.6l-4.8 4.8" stroke="#3d1a20" stroke-width="1.8" stroke-linecap="round"/></svg>',
 update:'<svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 5.2A2.8 2.8 0 1 0 8 10.8 2.8 2.8 0 0 0 8 5.2zm6.3 3.7-1.4.4a5 5 0 0 1-.5 1.2l.7 1.3-1.4 1.4-1.3-.7a5 5 0 0 1-1.2.5l-.4 1.4H7.2l-.4-1.4a5 5 0 0 1-1.2-.5l-1.3.7-1.4-1.4.7-1.3a5 5 0 0 1-.5-1.2L1.7 8.9V7.1l1.4-.4a5 5 0 0 1 .5-1.2l-.7-1.3 1.4-1.4 1.3.7a5 5 0 0 1 1.2-.5l.4-1.4h1.6l.4 1.4a5 5 0 0 1 1.2.5l1.3-.7 1.4 1.4-.7 1.3a5 5 0 0 1 .5 1.2l1.4.4z"/></svg>',
 test:'<svg viewBox="0 0 16 16" fill="currentColor"><path d="M14.6 3.6 12 6.2 9.8 4 12.4 1.4A4 4 0 0 0 7.3 6.6L1.8 12.1a1.5 1.5 0 0 0 2.1 2.1l5.5-5.5a4 4 0 0 0 5.2-5.1z"/></svg>'};
const TXT={online:"Undetected",offline:"Detected",update:"Updating",test:"Testing"};
const chip=s=>`<span class="chip s-${s}">${ICON[s]}${TXT[s]}</span>`;
document.getElementById("leg").innerHTML=["online","offline","update","test"].map(chip).join("");

let aktiv="ALL";
const filter=document.getElementById("filter");
function knoepfe(){
  const b=[...new Set(SPIELE.map(g=>g.spiel[0].toUpperCase()))].sort();
  filter.innerHTML=["ALL",...b].map(x=>`<button data-b="${x}" class="${x===aktiv?"akt":""}">${x}</button>`).join("");
}
filter.onclick=e=>{const b=e.target.closest("button");if(b){aktiv=b.dataset.b;zeichnen()}};
const stQ=document.getElementById("st-q");
stQ.value=new URLSearchParams(location.search).get("q")||"";
const norm=t=>t.toLowerCase().replace(/[–-]/g," ");
stQ.oninput=()=>{history.replaceState(null,"",stQ.value.trim()?"?q="+encodeURIComponent(stQ.value.trim()):location.pathname);zeichnen()};
function zeichnen(){
  knoepfe();
  const w=norm(stQ.value).split(/\s+/).filter(Boolean);
  const passt=(sp,n)=>w.every(x=>norm(sp+" "+n).includes(x));
  const g=(w.length?SPIELE.map(x=>({...x,produkte:x.produkte.filter(p=>passt(x.spiel,p[0]))})).filter(x=>x.produkte.length)
    :SPIELE.filter(x=>aktiv==="ALL"||x.spiel[0].toUpperCase()===aktiv)).sort((a,b)=>a.spiel.localeCompare(b.spiel));
  document.getElementById("liste").innerHTML=g.length?g.map(sp=>`<div class="spiel"><h2>${sp.spiel}</h2><div class="liste">${
    sp.produkte.map(([n,pr,os,s])=>`<div class="zeile"><b>${n}</b>
      <div class="preise">${pr.map(([t,p])=>`<span>${p} ${t}</span>`).join("")}</div>
      <div class="os"><small>Unterstützt:</small>${os}</div>
      <div class="st s-${s}">${ICON[s]}${TXT[s]}</div>
      <a class="kauf${s==="online"||s==="test"?"":" aus"}" href="/store/product/${n.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}/">${s==="online"||s==="test"?"Jetzt kaufen":"Nicht verfügbar"}</a></div>`).join("")
  }</div></div>`).join(""):`<div class="leer">${w.length?"Nichts gefunden für „"+stQ.value.trim()+"“.":"Keine Spiele unter diesem Buchstaben."}</div>`;
}
zeichnen();
// Automatisch vom Status-Waechter (tools/ezmod_status.py) aktualisiert
fetch("status.json",{cache:"no-store"}).then(r=>r.json()).then(j=>{
  SPIELE.forEach(g=>g.produkte.forEach(p=>{if(j.produkte[p[0]])p[3]=j.produkte[p[0]];else if(p[4]&&j.alle&&j.alle[p[4]])p[3]=j.alle[p[4]]}));
  document.getElementById("stand").textContent="Zuletzt geprüft: "+j.geprueft;
  zeichnen();
}).catch(()=>{});
