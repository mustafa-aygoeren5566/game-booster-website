// WebGL-Hintergrund fuer alle Funktions-Kacheln (.fk-bild): Glut-Nebel, Funken, Lichtkegel. Hover = staerker.
(()=>{const T=[...document.querySelectorAll(".fk-bild")];if(!T.length)return;
const cv=document.createElement("canvas"),gl=cv.getContext("webgl",{premultipliedAlpha:false});if(!gl)return;
const fs=`precision mediump float;uniform vec2 r;uniform float t,h,s;
float n(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
float v(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(n(i),n(i+vec2(1,0)),f.x),mix(n(i+vec2(0,1)),n(i+1.),f.x),f.y);}
float fbm(vec2 p){float a=.5,o=0.;for(int i=0;i<4;i++){o+=a*v(p);p*=2.1;a*=.5;}return o;}
void main(){vec2 u=gl_FragCoord.xy/r;vec2 p=(u-.5)*vec2(r.x/r.y,1.);
 float sm=fbm(p*2.2+vec2(t*.05+s,-t*.08));
 float core=exp(-dot(p*vec2(.9,1.3),p*vec2(.9,1.3))*3.2);
 vec3 bg=vec3(.13,.135,.16);
 vec3 c=bg+vec3(1.,.45,.12)*core*(.10+.10*h)*(.6+sm);
 c+=vec3(1.,.55,.2)*pow(sm,4.)*.10*(1.+h);
 vec2 g=u*vec2(r.x/r.y,1.)*14.;vec2 id=floor(g+vec2(0.,t*.6));float k=n(id+s);
 vec2 fp=fract(g+vec2(0.,t*.6))-.5;float sp=step(.93,k)*smoothstep(.09,0.,length(fp))*(.5+.5*sin(t*3.+k*40.));
 c+=vec3(1.,.7,.3)*sp*.5*(1.+h);
 c*=1.-.35*length(u-.5);
 gl_FragColor=vec4(c,1.);}`;
const sh=(y,x)=>{const o=gl.createShader(y);gl.shaderSource(o,x);gl.compileShader(o);return o};
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,"attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}"));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);
if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
const a=gl.getAttribLocation(pr,"p");gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
const U=k=>gl.getUniformLocation(pr,k),ur=U("r"),ut=U("t"),uh=U("h"),us=U("s");
const still=matchMedia("(prefers-reduced-motion: reduce)").matches,dpr=Math.min(2,devicePixelRatio||1);
const L=T.map((b,i)=>{const c=document.createElement("canvas");c.className="fk-fx";b.prepend(c);const o={b,c,x:c.getContext("2d"),h:0,z:0,s:i*7.3,sicht:true};
 const k=b.closest(".fk")||b;k.addEventListener("mouseenter",()=>o.z=1);k.addEventListener("mouseleave",()=>o.z=0);return o});
const io=new IntersectionObserver(e=>e.forEach(x=>{const o=L.find(o=>o.b===x.target);if(o)o.sicht=x.isIntersecting}));L.forEach(o=>io.observe(o.b));
const f=z=>{const t=still?3:z/1000;for(const o of L){if(!o.sicht)continue;o.h+=(o.z-o.h)*.08;
 const w=Math.max(1,o.b.clientWidth*dpr|0),hh=Math.max(1,o.b.clientHeight*dpr|0);
 if(o.c.width!==w||o.c.height!==hh){o.c.width=w;o.c.height=hh}if(cv.width!==w||cv.height!==hh){cv.width=w;cv.height=hh}
 gl.viewport(0,0,w,hh);gl.uniform2f(ur,w,hh);gl.uniform1f(ut,t);gl.uniform1f(uh,o.h);gl.uniform1f(us,o.s);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);o.x.drawImage(cv,0,0)}
 if(!still)requestAnimationFrame(f)};requestAnimationFrame(f)})();
