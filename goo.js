'use strict'
// The slime play button on the homepage. One canvas, no libraries.
// Physics runs here on the CPU. The shader draws the shape by ray marching.
// Starts after the page has loaded and painted, so it can never hold the page back.
;(start=>document.readyState==='complete'?setTimeout(start,60):addEventListener('load',()=>setTimeout(start,60)))(()=>{
const box=document.getElementById('goo'),canvas=box.querySelector('canvas')
// The stylesheet sets the size. If a browser still has an older one saved, leave the slime out:
// an unsized canvas grows every time its buffer is resized.
if(getComputedStyle(canvas).position!=='absolute'){box.hidden=true;return}
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches
const gl=canvas.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:true,powerPreference:'high-performance'})
const HALF=1.72,CAM=6,N=9
const rgb=h=>[1,3,5].map(i=>Math.pow(parseInt(h.slice(i,i+2),16)/255,2.2))
const LIME='#c1fb68',palette=[LIME,...mapTracks.map(t=>t.color)]

const frag=`precision highp float;
uniform vec2 uRes;uniform vec4 uBody,uSquash,uTip,uHit,uDrop[9];uniform vec3 uCol,uDropCol[9];uniform mat3 uRot;uniform float uTime,uRound;
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float tri(vec2 p,float r){const float k=1.7320508;p.x=abs(p.x)-r;p.y=p.y+r/k;if(p.x+k*p.y>0.)p=vec2(p.x-k*p.y,-k*p.x-p.y)*.5;p.x-=clamp(p.x,-2.*r,0.);return -length(p)*sign(p.y);}
float body(vec3 p){
 vec3 q=p-uBody.xyz,a=uSquash.xyz;float s=uSquash.w,l=dot(q,a);
 q=(q-a*l)*sqrt(s)+a*l/s;q=(q*uRot)/uBody.w;
 float t=tri(vec2(q.y,q.x+.08),.66);vec2 w=vec2(t,abs(q.z)-.13);
 float d=min(max(w.x,w.y),0.)+length(max(w,0.))-.25;
 d=mix(d,length(q)-.78,uRound);
 return d*uBody.w*min(s,1./sqrt(s));
}
float limb(vec3 p){
 vec3 a=uBody.xyz,ba=uTip.xyz-a,pa=p-a;float L=length(ba),h=clamp(dot(pa,ba)/(L*L+1e-4),0.,1.);
 float r=mix(.36*uBody.w,uTip.w,h)*(1.-min(L*.27,.72)*4.*h*(1.-h));
 return (length(pa-ba*h)-r)*.85;
}
float map(vec3 p){
 float d=smin(body(p),limb(p),.3);
 for(int i=0;i<9;i++)d=smin(d,length(p-uDrop[i].xyz)-uDrop[i].w,.24);
 float r=length(p-uHit.xyz);
 return d+uHit.w*sin(r*9.-uTime*15.)*exp(-r*1.7);
}
vec3 normal(vec3 p){vec2 e=vec2(.004,-.004);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}
vec3 tone(vec3 p){
 vec3 c=uCol;float wB=exp(-min(body(p),limb(p))*11.),w=wB;c*=wB;
 for(int i=0;i<9;i++){float k=exp(-(length(p-uDrop[i].xyz)-uDrop[i].w)*11.);c+=uDropCol[i]*k;w+=k;}
 return c/w;
}
// A dark studio with one big softbox above, a tall strip on the left and a rim light behind.
vec3 studio(vec3 r){
 float top=smoothstep(.45,.8,r.y)*smoothstep(.95,.35,abs(r.x-.1));
 float strip=smoothstep(.2,.05,abs(r.x+.72))*smoothstep(.75,.35,abs(r.y-.05))*step(-.2,r.z);
 float rim=smoothstep(.45,.9,r.x)*smoothstep(.7,.0,abs(r.y+.1));
 return vec3(1.,.98,.94)*top*1.7+vec3(.9,.96,1.)*strip*2.2+vec3(1.,.8,.7)*rim*.55+.05+.07*max(r.y,0.);
}
void main(){
 vec2 uv=(gl_FragCoord.xy*2.-uRes)/uRes.y*${HALF.toFixed(2)};
 vec3 ro=vec3(0.,0.,${CAM}.),rd=normalize(vec3(uv,-${CAM}.));
 // Skip pixels that cannot touch anything.
 float near=1e3,b;vec3 o;
 o=uBody.xyz-ro;near=min(near,length(o-rd*dot(o,rd))-1.55*uBody.w*max(uSquash.w,1./sqrt(uSquash.w)));
 vec3 mid=(uBody.xyz+uTip.xyz)*.5-ro;near=min(near,length(mid-rd*dot(mid,rd))-length(uBody.xyz-uTip.xyz)*.5-.5);
 for(int i=0;i<9;i++){o=uDrop[i].xyz-ro;near=min(near,length(o-rd*dot(o,rd))-uDrop[i].w-.12);}
 if(near>0.){gl_FragColor=vec4(0.);return;}
 float t=3.,d=1.,px=${HALF.toFixed(2)}*2./uRes.y,edge=1e3;bool hit=false;
 for(int i=0;i<64;i++){d=map(ro+rd*t);edge=min(edge,d);if(d<.0025){hit=true;break;}t+=d*.9;if(t>9.5)break;}
 float cover=hit?1.:1.-smoothstep(0.,px*1.6,edge);
 if(cover<=0.){gl_FragColor=vec4(0.);return;}
 if(!hit){t=3.;for(int i=0;i<40;i++){d=map(ro+rd*t);if(d<edge+.002)break;t+=d*.9;}}
 vec3 p=ro+rd*t,n=normal(p),c=tone(p),r=reflect(rd,n);
 float f=pow(1.-max(dot(n,-rd),0.),4.);
 float thin=clamp(map(p-n*.34)/-.34,0.,1.);
 vec3 sun=normalize(vec3(-.45,.8,.55));
 float wrap=clamp(dot(n,sun)*.6+.4,0.,1.);
 float ao=clamp(.45+map(p+n*.22)*2.6,0.,1.);
 vec3 inside=studio(refract(rd,n,.72));
 vec3 col=c*(.16+.8*wrap)*ao;
 col+=c*(1.-thin)*.5+c*c*inside*.4;
 col+=c*pow(clamp(dot(rd,-n)*.5+.5-dot(n,sun)*.5,0.,1.),3.)*.22;
 col+=studio(r)*mix(.075,.8,f)*mix(.5,1.,ao);
 col+=pow(max(dot(r,sun),0.),190.)*2.2;
 col=mix(vec3(dot(col,vec3(.21,.72,.07))),col,1.22)*.9;col=max(col,0.);
 col=(col*(2.51*col+.03))/(col*(2.43*col+.59)+.14);
 gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(1./2.2))*cover,cover);
}`

function program(){
 const p=gl.createProgram()
 for(const [type,src] of [[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,frag]]){
  const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);gl.attachShader(p,s)
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){console.warn(gl.getShaderInfoLog(s));return null}
 }
 gl.linkProgram(p);return gl.getProgramParameter(p,gl.LINK_STATUS)?p:null
}
const prog=gl&&program()
if(!prog){box.classList.add('flat');window.goo={tint(){}};return}
gl.useProgram(prog)
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
gl.enableVertexAttribArray(0);gl.bindAttribLocation(prog,0,'a');gl.linkProgram(prog);gl.useProgram(prog);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0)
const U={};for(const n of ['uRes','uBody','uSquash','uTip','uHit','uDrop','uCol','uDropCol','uRot','uTime','uRound'])U[n]=gl.getUniformLocation(prog,n)

// World state. Positions use the same units as the shader.
const body={x:0,y:0,vx:0,vy:0,s:calm?1:.05,vs:0,yaw:-.35,pitch:.12,wy:0,wp:0,round:calm?0:1,vr:0}
const tip={x:0,y:0,vx:0,vy:0},hit={x:0,y:0,z:.4,a:0}
const mouse={x:0,y:0,in:false,down:false,moved:0,t:0,vx:0,vy:0}
let time=calm?2:0,played=false,colour=0,burst=calm?0:.55,color=rgb(LIME),goal=color,ghost=0,wake=0
const drops=mapTracks.map((t,i)=>{
 const a=i/N*6.283,far=calm?1:2.6
 return {x:Math.cos(a)*far*1.5,y:Math.sin(a)*far,z:0,vx:0,vy:0,vz:0,r:.1+.055*((i*5)%4)/3,a,ring:1.4+.2*((i*7)%3),tilt:(i%3-1)*.55,speed:.32+.05*(i%4)}
})
gl.uniform3fv(U.uDropCol,new Float32Array(mapTracks.flatMap(t=>rgb(t.color))))

function pop(){
 colour=(colour+1)%palette.length;goal=rgb(palette[colour]);burst=.42;body.vs=-9;body.wy+=(mouse.x<body.x?-1:1)*9
 hit.x=mouse.x;hit.y=mouse.y;hit.a=.07
 for(const d of drops){
  const dx=d.x-body.x||.1,dy=d.y-body.y||.1,l=Math.hypot(dx,dy),k=6+4*Math.random()
  d.x=body.x+dx/l*.35;d.y=body.y+dy/l*.35;d.vx=dx/l*k*1.25;d.vy=dy/l*k;d.vz=(Math.random()-.2)*7
 }
}
function step(h){
 time+=h;burst=Math.max(0,burst-h)
 const wide=canvas.width/canvas.height*HALF,limit=(v,m)=>Math.max(-m,Math.min(m,v))
 let hx=mouse.x,hy=mouse.y,pull=mouse.down
 // Until someone plays, it tugs on itself so people can see that it stretches.
 if(!played&&!calm){
  ghost=(time-2.2)%5.2
  if(time>2.2&&ghost<1.15){const g=ghost/1.15,a=2.4*Math.floor((time-2.2)/5.2)+.35;hx=Math.cos(a)*1.9*g;hy=Math.sin(a)*1.1*g;pull=true}
 }
 // Tip: follows the hand when pulled, otherwise springs back into the body and overshoots.
 let gx=body.x,gy=body.y,k=120,c=7
 if(pull){gx=limit(hx,wide-.3);gy=limit(hy,HALF-.3);k=420;c=30}
 else if(mouse.in){const dx=hx-body.x,dy=hy-body.y,l=Math.hypot(dx,dy)||1,m=Math.min(l,.78);gx+=dx/l*m;gy+=dy/l*m;k=90;c=11}
 tip.vx+=((gx-tip.x)*k-tip.vx*c)*h;tip.vy+=((gy-tip.y)*k-tip.vy*c)*h;tip.x+=tip.vx*h;tip.y+=tip.vy*h
 // Body: tied to the middle of the canvas and dragged along by the tip.
 const fx=(tip.x-body.x)*(pull?26:20),fy=(tip.y-body.y)*(pull?26:20),float=calm?0:Math.sin(time*1.3)*.05
 body.vx+=(fx-body.x*34-body.vx*4.2)*h;body.vy+=(fy-(body.y-float)*34-body.vy*4.2)*h;body.x+=body.vx*h;body.y+=body.vy*h
 const size=burst>0?.3:1;body.vs+=((size-body.s)*150-body.vs*9)*h;body.s=Math.max(.05,body.s+body.vs*h)
 body.vr+=(((burst>0?1:0)-body.round)*90-body.vr*13)*h;body.round+=body.vr*h
 // It looks toward the pointer.
 const lx=mouse.in?limit((hx-body.x)*.42,.75):-.35+Math.sin(time*.7)*.28,ly=mouse.in?limit(-(hy-body.y)*.4,.6):.12+Math.sin(time*.9)*.12
 const turn=Math.round((body.yaw-lx)/6.2832)*6.2832+lx
 body.wy+=((turn-body.yaw)*30-body.wy*3.6)*h;body.wp+=((ly-body.pitch)*42-body.wp*6)*h;body.yaw+=body.wy*h;body.pitch+=body.wp*h
 hit.a*=Math.exp(-h*2.6)
 for(const d of drops){
  d.a+=d.speed*h
  let tx=body.x*.4+Math.cos(d.a)*d.ring*1.32,ty=body.y*.4+Math.sin(d.a)*d.ring*.62+Math.cos(d.a)*d.tilt,tz=Math.sin(d.a)*.75,s=burst>0?4:15
  if(mouse.in&&!burst){const dx=hx-d.x,dy=hy-d.y,q=Math.exp(-(dx*dx+dy*dy)*.9);tx+=(hx-tx)*q*.75;ty+=(hy-ty)*q*.75;tz+=(.5-tz)*q}
  d.vx+=((tx-d.x)*s-d.vx*2.6)*h;d.vy+=((ty-d.y)*s-d.vy*2.6)*h;d.vz+=((tz-d.z)*s-d.vz*2.6)*h
  d.x+=d.vx*h;d.y+=d.vy*h;d.z+=d.vz*h
  d.z=limit(d.z,1.3)
  const near=(CAM-d.z)/CAM,ex=wide*near-d.r-.08;if(Math.abs(d.x)>ex){d.x=limit(d.x,ex);d.vx*=-.6}
  const ey=HALF*.92*near-d.r;if(Math.abs(d.y)>ey){d.y=limit(d.y,ey);d.vy*=-.6}
   }
 color=color.map((v,i)=>v+(goal[i]-v)*Math.min(1,h*7))
}
const dropData=new Float32Array(N*4)
function paint(){
 gl.viewport(0,0,canvas.width,canvas.height)
 const v=Math.hypot(body.vx,body.vy),s=1+Math.min(v*.055,.38),cy=Math.cos(body.yaw),sy=Math.sin(body.yaw),cp=Math.cos(body.pitch),sp=Math.sin(body.pitch)
 gl.uniform2f(U.uRes,canvas.width,canvas.height);gl.uniform4f(U.uBody,body.x,body.y,0,body.s)
 gl.uniform4f(U.uSquash,v>.01?body.vx/v:1,v>.01?body.vy/v:0,0,s)
 gl.uniform4f(U.uTip,tip.x,tip.y,.12,.27*Math.min(1,body.s));gl.uniform4f(U.uHit,hit.x,hit.y,hit.z,hit.a)
 gl.uniformMatrix3fv(U.uRot,false,[cy,0,-sy,sy*sp,cp,cy*sp,sy*cp,-sp,cy*cp])
 drops.forEach((d,i)=>dropData.set([d.x,d.y,d.z,d.r],i*4));gl.uniform4fv(U.uDrop,dropData)
 gl.uniform3fv(U.uCol,color);gl.uniform1f(U.uTime,time);gl.uniform1f(U.uRound,Math.max(0,Math.min(1,body.round)))
 gl.drawArrays(gl.TRIANGLES,0,3)
}

// Loop: only while visible, and at a lower resolution if the device struggles.
let quality=Math.min(devicePixelRatio||1,1.6),seen=false,running=false,last=0,slow=0,frames=0
function size(){const r=canvas.getBoundingClientRect(),q=Math.min(quality,1600/r.width,900/r.height);canvas.width=Math.max(1,Math.round(r.width*q));canvas.height=Math.max(1,Math.round(r.height*q))}
function frame(now){
 if(!seen||document.hidden||document.querySelector('dialog[open]')||calm&&now>wake){running=false;return}
 const gap=Math.min(now-last,50);last=now
 for(let left=gap/1000;left>0;left-=1/120)step(Math.min(left,1/120))
 paint()
 frames++;slow+=gap>24?1:0
 if(frames===24){if(slow>12&&quality>.45){quality=Math.max(.45,quality*.75);size()}frames=slow=0}
 requestAnimationFrame(frame)
}
function run(ms=2500){wake=performance.now()+ms;if(!running&&seen){running=true;last=performance.now();requestAnimationFrame(frame)}}
new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;if(seen){calm?paint():run()}}).observe(canvas)
new ResizeObserver(()=>{size();paint()}).observe(canvas)
document.addEventListener('visibilitychange',()=>{if(!calm)run()})
document.getElementById('clip').addEventListener('close',()=>{if(!calm)run()})

function at(e){
 const r=canvas.getBoundingClientRect(),k=HALF*2/r.height
 mouse.x=(e.clientX-r.left-r.width/2)*k;mouse.y=-(e.clientY-r.top-r.height/2)*k;mouse.in=true
}
canvas.addEventListener('pointerdown',e=>{
 if(e.button)return
 at(e);mouse.down=true;mouse.moved=0;mouse.sx=mouse.x;mouse.sy=mouse.y;played=true;canvas.setPointerCapture(e.pointerId);canvas.classList.add('held')
 hit.x=mouse.x;hit.y=mouse.y;hit.a=.03;run()
})
canvas.addEventListener('pointermove',e=>{at(e);if(mouse.down)mouse.moved=Math.max(mouse.moved,Math.hypot(mouse.x-mouse.sx,mouse.y-mouse.sy));run()})
canvas.addEventListener('pointerup',e=>{
 if(!mouse.down)return
 mouse.down=false;canvas.classList.remove('held')
 if(mouse.moved<.09)pop()
 else{const l=Math.hypot(tip.x-body.x,tip.y-body.y);body.wy+=(tip.x-body.x)*-5;hit.x=body.x;hit.y=body.y;hit.a=Math.min(.06,l*.03)}
 if(e.pointerType!=='mouse')mouse.in=false
 run()
})
const drop=()=>{mouse.down=mouse.in=false;canvas.classList.remove('held');run()}
canvas.addEventListener('pointercancel',drop);canvas.addEventListener('pointerleave',()=>{if(!mouse.down)drop()})
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();seen=false;box.classList.add('flat')})

// Hovering a lesson turns the slime into that track's color.
window.goo={tint(c){goal=rgb(c||palette[colour]);if(!calm)run()},state:()=>({body:{...body},tip:{...tip},colour,quality})}
})
