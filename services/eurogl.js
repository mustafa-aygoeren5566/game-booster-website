// Euro-Zeichen per WebGL-Shader (SDF): Gelb-Orange-Verlauf, Glanz, leichtes Leuchten.
(()=>{for(const c of document.querySelectorAll("canvas.eurogl")){
const gl=c.getContext("webgl",{premultipliedAlpha:false,alpha:true});if(!gl)continue;
const fb=c.closest("svg")?.querySelector(".euro-fb");
const fs=`precision mediump float;uniform vec2 r;uniform float t;
float seg(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h);}
void main(){vec2 p=(gl_FragCoord.xy-.5*r)/r.y;p.y=-p.y;p*=1.0;
 vec2 q=p-vec2(.06,0.);float ang=atan(q.y,q.x);float ring=abs(length(q)-.26);
 float arc=abs(ang)>0.62?ring:1.;arc=min(arc,length(q-.26*vec2(cos(.62),sin(.62))));arc=min(arc,length(q-.26*vec2(cos(.62),-sin(.62))));
 float d=arc-.045;
 d=min(d,seg(p,vec2(-.30,-.06),vec2(.06,-.06))-.032);
 d=min(d,seg(p,vec2(-.30,.06),vec2(.03,.06))-.032);
 float aa=1.5/r.y;float m=smoothstep(aa,-aa,d);
 vec3 c=mix(vec3(1.,.82,.25),vec3(1.,.45,.12),clamp(p.y*1.6+.5,0.,1.));
 float sh=smoothstep(.07,0.,abs(p.x+p.y*.5-(fract(t*.3)*1.8-.9)));c+=sh*.55;
 float glow=exp(-max(d,0.)*28.)*.45;
 gl_FragColor=vec4(c,max(m,glow*(1.-m)*.6));}`;
const sh=(y,x)=>{const o=gl.createShader(y);gl.shaderSource(o,x);gl.compileShader(o);return o};
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,"attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}"));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);
if(!gl.getProgramParameter(pr,gl.LINK_STATUS))continue;gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
const a=gl.getAttribLocation(pr,"p");gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
const ur=gl.getUniformLocation(pr,"r"),ut=gl.getUniformLocation(pr,"t");
gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
if(fb)fb.style.display="none";
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
const f=z=>{const d=Math.min(3,devicePixelRatio||1)*2,w=Math.max(1,c.clientWidth*d|0),h=Math.max(1,c.clientHeight*d|0);
 if(c.width!==w||c.height!==h){c.width=w;c.height=h}gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
 gl.uniform2f(ur,w,h);gl.uniform1f(ut,still?1.5:z/1000);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);if(!still)requestAnimationFrame(f)};
requestAnimationFrame(f)}})();
