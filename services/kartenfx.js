// WebGL-Hintergrund fuer die Produktkarten (.pc-bild). Ein einziger WebGL-Kontext
// rendert reihum jede sichtbare Karte und kopiert das Bild in deren 2D-Canvas.
(()=>{
const gl0=document.createElement("canvas"), gl=gl0.getContext("webgl",{premultipliedAlpha:false,preserveDrawingBuffer:true});
if(!gl)return;
const VS="attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FS=`precision mediump float;
uniform vec2 R;uniform float T,H,S;uniform vec3 C;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
void main(){
 vec2 uv=gl_FragCoord.xy/R, q=(gl_FragCoord.xy-.5*R)/R.y;
 float t=T*.12+S*7.;
 // Rauch
 vec2 w=vec2(fbm(q*2.2+t),fbm(q*2.2-t+3.1));
 float sm=fbm(q*2.6+w*1.6+vec2(0.,-t*1.4));
 // Glut in der Mitte
 float d=length(q*vec2(.9,1.15));
 float glow=exp(-d*d*(5.5-H*1.8))*(.75+.25*sin(T*1.3+S*5.));
 vec3 col=vec3(.045,.045,.055);
 col+=C*glow*(.55+.9*sm);
 col+=C*pow(sm,3.)*.35*(1.-d);
 // Lichtstreifen
 float st=smoothstep(.985,1.,sin((q.x+q.y*.6)*18.-T*1.7+S*3.))*.18*(1.-d);
 col+=mix(C,vec3(1),.5)*st*(.5+H);
 // Halftone-Punkte
 vec2 g=fract(gl_FragCoord.xy/5.)-.5;
 float dot_=smoothstep(.32,.18,length(g))*glow*.22;
 col+=C*dot_;
 // Funken
 vec2 sp=gl_FragCoord.xy/vec2(9.,9.)+vec2(0.,T*6.);
 float sk=step(.996,h(floor(sp)))*smoothstep(.6,0.,length(fract(sp)-.5))*(1.-uv.y)*1.4;
 col+=mix(C,vec3(1.,.9,.6),.6)*sk*(.5+H);
 // Vignette
 col*=1.-.55*pow(length(uv-.5)*1.25,2.);
 gl_FragColor=vec4(col,1.);}`;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;
gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
const ap=gl.getAttribLocation(pr,"p");gl.enableVertexAttribArray(ap);gl.vertexAttribPointer(ap,2,gl.FLOAT,false,0,0);
const U=k=>gl.getUniformLocation(pr,k), uR=U("R"),uT=U("T"),uH=U("H"),uS=U("S"),uC=U("C");
const farbe=s=>{const m=/#([0-9a-f]{6})/i.exec(s||"");const v=m?parseInt(m[1],16):0xff8a3d;return[(v>>16&255)/255,(v>>8&255)/255,(v&255)/255]};
const ruhig=matchMedia("(prefers-reduced-motion: reduce)").matches;
let karten=[];
function sammeln(){
  karten=[...document.querySelectorAll(".pc-bild:not(.foto)")].map((el,i)=>{
    let c=el.querySelector("canvas.fx");
    if(!c){c=document.createElement("canvas");c.className="fx";el.prepend(c);el.classList.add("hat-fx")}
    const a=el.closest(".pc");
    const k={el,c,x:c.getContext("2d"),col:farbe(getComputedStyle(el).getPropertyValue("--c2")),s:(i*.137)%1,h:0,ziel:0};
    if(a){a.onmouseenter=()=>k.ziel=1;a.onmouseleave=()=>k.ziel=0}
    return k;
  });
}
new MutationObserver(sammeln).observe(document.body,{childList:true,subtree:true});
sammeln();
const t0=performance.now();
function bild(){
  const T=(performance.now()-t0)/1000, dpr=Math.min(devicePixelRatio||1,1.5);
  for(const k of karten){
    const r=k.el.getBoundingClientRect();
    if(!r.width||r.bottom<0||r.top>innerHeight)continue;
    const W=Math.round(r.width*dpr),Hh=Math.round(r.height*dpr);
    if(k.c.width!==W||k.c.height!==Hh){k.c.width=W;k.c.height=Hh}
    if(gl0.width!==W||gl0.height!==Hh){gl0.width=W;gl0.height=Hh}
    k.h+=(k.ziel-k.h)*.08;
    gl.viewport(0,0,W,Hh);
    gl.uniform2f(uR,W,Hh);gl.uniform1f(uT,ruhig?2:T);gl.uniform1f(uH,k.h);gl.uniform1f(uS,k.s);gl.uniform3fv(uC,k.col);
    gl.drawArrays(gl.TRIANGLES,0,3);
    k.x.drawImage(gl0,0,0);
  }
  if(!ruhig)requestAnimationFrame(bild);
}
requestAnimationFrame(bild);
if(ruhig)new MutationObserver(()=>requestAnimationFrame(bild)).observe(document.body,{childList:true,subtree:true});
})();
