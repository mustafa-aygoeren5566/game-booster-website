const API="https://65-20-95-163.sslip.io/api/bewertung";
const STERN='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1L3.2 9.4l6.1-.8z"/></svg>';
const $=id=>document.getElementById(id);
const esc=t=>t.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const sterne=n=>[1,2,3,4,5].map(i=>`<span style="color:${i<=Math.round(n)?"#ff8a3d":"#4a4b56"}">${STERN}</span>`).join("");
function zeigen(l){
  const n=l.length,sum=l.reduce((a,b)=>a+b.sterne,0),avg=n?sum/n:0;
  $("schnitt").innerHTML=(n?avg.toFixed(1).replace(".",","):"–")+"<small> / 5</small>";
  $("schnitt-st").innerHTML=sterne(avg);
  $("anzahl").textContent=n?`${n} Bewertung${n>1?"en":""}`:"Noch keine Bewertungen";
  $("bars").innerHTML=[5,4,3,2,1].map(s=>{const c=l.filter(b=>b.sterne===s).length;return `<div class="bw-bar">${s}<span><i style="width:${n?c/n*100:0}%"></i></span>${c}</div>`}).join("");
  if(n)$("liste").innerHTML=l.map(b=>`<div class="bw-item"><div class="bw-top"><div class="bw-av">${esc(b.name[0]||"K").toUpperCase()}</div><div><div class="bw-name">${esc(b.name)}</div><div class="bw-meta">${esc(b.produkt)} · ${esc(b.datum)}</div></div><div class="bw-check">✓ Verifizierter Kauf</div></div><div class="st">${sterne(b.sterne)}</div><p>${esc(b.text)}</p></div>`).join("");
}
function laden(){fetch(API).then(r=>r.json()).then(d=>zeigen(d.bewertungen||[])).catch(()=>zeigen([]))}
let wahl=0;
$("wahl").innerHTML=[1,2,3,4,5].map(i=>`<button type="button" data-s="${i}">${STERN}</button>`).join("");
const setz=n=>[...$("wahl").children].forEach(b=>b.classList.toggle("an",+b.dataset.s<=n));
$("wahl").addEventListener("click",e=>{const b=e.target.closest("button");if(b){wahl=+b.dataset.s;setz(wahl)}});
$("wahl").addEventListener("mouseover",e=>{const b=e.target.closest("button");if(b)setz(+b.dataset.s)});
$("wahl").addEventListener("mouseleave",()=>setz(wahl));
$("oeffnen").onclick=()=>{$("form").classList.add("auf");$("f-nr").focus()};
$("abbruch").onclick=()=>$("form").classList.remove("auf");
$("form").onsubmit=e=>{
  e.preventDefault();const m=$("msg");m.className="bw-msg";
  if(!wahl){m.textContent="Bitte Sterne wählen.";m.classList.add("f");return}
  m.textContent="Wird geprüft …";
  fetch(API,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({nummer:$("f-nr").value,sterne:wahl,name:$("f-name").value,text:$("f-text").value})})
  .then(r=>r.json()).then(d=>{if(d.ok){m.textContent="Danke für deine Bewertung!";m.classList.add("o");$("form").reset();wahl=0;setz(0);laden()}else{m.textContent=d.fehler||"Fehler.";m.classList.add("f")}})
  .catch(()=>{m.textContent="Server nicht erreichbar.";m.classList.add("f")});
};
laden();
