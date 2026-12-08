// WebGL-Shader hinter Knopf-Schrift (Klasse .glk): fliessende Gelb-Orange-Glut, Glanz bei Hover.
(()=>{
const knoepfe=[...document.querySelectorAll(".glk")];if(!knoepfe.length)return;
const cv=document.createElement("canvas"),gl=cv.getContext("webgl",{premultipliedAlpha:false});if(!gl)return;
const vs="attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}";
const fs=`precision mediump float;uniform vec2 r;uniform float t,h;
float n(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
float s(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(n(i),n(i+vec2(1,0)),f.x),mix(n(i+vec2(0,1)),n(i+1.),f.x),f.y);}
void main(){vec2 u=gl_FragCoord.xy/r;vec2 q=u*vec2(r.x/r.y,1.)*3.;
float f=s(q+vec2(t*.6,-t*.4))*.6+s(q*2.-vec2(t*.9,t*.3))*.4;
vec3 c=mix(vec3(1.,.78,.2),vec3(1.,.45,.12),u.x*.7+f*.5);
c+=vec3(1.,.9,.6)*pow(f,3.)*.5;
float g=smoothstep(.08,0.,abs(u.x-fract(t*.35)*1.6+.3-u.y*.25));c+=g*.6*h;
gl_FragColor=vec4(c,1.);}`;
const sh=(ty,src)=>{const o=gl.createShader(ty);gl.shaderSource(o,src);gl.compileShader(o);return o};
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
const pl=gl.getAttribLocation(pr,"p");gl.enableVertexAttribArray(pl);gl.vertexAttribPointer(pl,2,gl.FLOAT,false,0,0);
const ur=gl.getUniformLocation(pr,"r"),ut=gl.getUniformLocation(pr,"t"),uh=gl.getUniformLocation(pr,"h");
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
const L=knoepfe.map(k=>{const c=document.createElement("canvas");c.className="glk-fx";k.prepend(c);let h=0;k.addEventListener("mouseenter",()=>h=1);k.addEventListener("mouseleave",()=>h=0);return{k,c,x:c.getContext("2d"),get h(){return h}}});
const dpr=Math.min(2,devicePixelRatio||1);
let zt=0,lz=0;function bild(z){const dt=lz?Math.min(.05,(z-lz)/1000):0;lz=z;const an=L.some(o=>o.h);if(an&&!still)zt+=dt;const t=zt+2;for(const o of L){if(!o.k.contains(o.c))o.k.prepend(o.c);const w=Math.max(1,o.k.offsetWidth*dpr|0),hh=Math.max(1,o.k.offsetHeight*dpr|0);
 if(o.c.width!==w||o.c.height!==hh){o.c.width=w;o.c.height=hh}if(cv.width!==w||cv.height!==hh){cv.width=w;cv.height=hh}
 gl.viewport(0,0,w,hh);gl.uniform2f(ur,w,hh);gl.uniform1f(ut,t);gl.uniform1f(uh,o.h);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);o.x.clearRect(0,0,w,hh);o.x.drawImage(cv,0,0)}
 if(!still)requestAnimationFrame(bild)}
requestAnimationFrame(bild);
})();
