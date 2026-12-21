// Deterministic Canvas scenes. Time is a fraction of a four-second cycle.
const palettes=[['#17201e','#c2fb62','#f5ffec'],['#271747','#b8a0ff','#ffecbc'],['#052852','#65e2fb','#eefaff'],['#44182b','#ff795b','#ffeccc'],['#241743','#ff86bd','#ffcd82'],['#f5cf75','#a43f28','#231d17']]
function draw(canvas,recipe,t,label=recipe.label,color=recipe.id%6){
 const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height
 const [bg,a,b]=palettes[color],s=Math.min(w/640,h/360),pi=Math.PI,tau=2*pi,q=t*tau
 const {sin,cos}=Math
 ctx.save();ctx.fillStyle=bg;ctx.fillRect(0,0,w,h)
 ctx.translate(w/2,h/2);ctx.scale(s,s)
 function box(x,y,W,H,c,r=0){ctx.fillStyle=c;ctx.beginPath();ctx.roundRect(x,y,W,H,r);ctx.fill()}
 function line(x,y,X,Y,c,d=2){ctx.strokeStyle=c;ctx.lineWidth=d;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke()}
 function ring(x,y,r,c,d=0,end=tau){
 ctx.beginPath();ctx.arc(x,y,r,-pi/2,end-pi/2)
 if(d){ctx.strokeStyle=c;ctx.lineWidth=d;ctx.stroke()}else{ctx.fillStyle=c;ctx.fill()}}
 function type(txt,y,size,c=b,max=548,x=0){
 ctx.direction=/^[^\p{L}]*[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(txt)?'rtl':'ltr';ctx.fillStyle=c;ctx.textAlign='center';ctx.textBaseline='middle'
 ctx.font='900 '+size+'px Arial, sans-serif';ctx.fillText(txt,x,y,max)}
 switch(recipe.visual){
 case 0:
 if(recipe.title==='Neon sign'){
  const lit=t>.19||(t>.05&&t<.09)||(t>.13&&t<.16)
  for(let y=-166;y<180;y+=28)line(-320,y,320,y,b+'0d')
  ctx.shadowColor=a;ctx.shadowBlur=lit?24*s:0
  ctx.strokeStyle=lit?a:a+'30';ctx.lineWidth=4
  ctx.beginPath();ctx.roundRect(-260,-99,520,198,28);ctx.stroke()
  type(label,4,116,lit?a:a+'40',460)
  if(lit){ctx.shadowBlur=9*s;type(label,4,116,b,460)}
  break
 }
 if(recipe.title==='Credit roll'){
  const [headline,...names]=label.split('|').map(v=>v.trim())
  const y=h/(2*s)+40-t*(h/s+640)
  type(headline,y,64,a)
  for(const [i,role,name] of [[0,'DIRECTOR','Sam Lee'],[1,'EDITOR','Eva Silva'],[2,'MUSIC','Alex Park']]){
   type(role,y+84+i*112,19,a)
   type(names[i]||name,y+124+i*112,39)
  }
  break
 }
 if(recipe.title==='Myth check'){
  const [headline,myth,fact]=label.split('|').map(v=>v.trim())
  const reveal=t>.58
  const x=reveal?0:Math.max(0,1-t*6)*-600
  box(-104+x,-121,208,46,a,23)
  type(reveal?'FACT':'MYTH',-96,24,bg,180,x)
  type(reveal?(fact||'Bats can see.'):(myth||'Bats are blind.'),2,65,b,548,x)
  type(headline,92,31,a,510,x)
  break
 }
 for(let i=-6;i<=6;i++){
 const y=i*96+sin(q)*15
 type(label,y,90+9*sin(q+i),i===0?a:b+'30',535,20*sin(q+i))}
 break
 case 1:
 for(let i=0;i<3;i++){ctx.save();ctx.rotate(i*1.05+q/6)
 ctx.beginPath();ctx.ellipse(0,0,202,74,0,0,tau);ctx.strokeStyle=a+'99';ctx.lineWidth=2;ctx.stroke()
 ring(202*cos(q+i),74*sin(q+i),10,a);ctx.restore()}
 type(label,0,60,b,330);break
 case 2:
 for(let i=0;i<5;i++)line(-246,110-i*48,246,110-i*48,b+'35',1)
 for(let i=0;i<10;i++){
 const H=(26+i*16+16*sin(i*2))*(.78+.22*sin(q-i*.42))
 box(i*49-241,110-H,39,H,i===9?b:a,5)}
 type(label,-122,33);break
 case 3:
 for(let i=-31;i<=31;i++){const H=5+92*Math.abs(sin(i*.26+q)*cos(i*.15-q))*Math.exp(-i*i/720)
 box(i*8-2,-H-24,5,H*2,i%5?a:b,3)}
 type(label,112,38);break
 case 4:
 ring(0,-48,95,b)
 for(let i=0;i<10;i++)box(-110,-50+i*10,220,2+i*.65,bg)
 box(-600,42,1200,800,bg)
 for(let i=-18;i<=18;i++)line(i*15,42,i*260,700,a+'88')
 for(let i=0;i<16;i++){const y=42+690*((i+t)/16)**3;line(-600,y,600,y,a+'88')}
 type(label,3,67,a);break
 case 5:
 for(let i=-2;i<=0;i++){ctx.save();ctx.rotate(i*.13+.055*sin(q+i))
 box(-194,-111,388,222,i===0?'#fff9eb':i===-1?a:'#887974',5)
 if(!i){type(label,0,44,'#222018',340);line(-155,60,155,60,'#413b33');type('01   /   FIELD NOTES',-70,13,'#514438')}
 ctx.restore()}break
 case 6:
 for(let x=-315;x<320;x+=18)for(let y=-180;y<181;y+=18)ring(x,y,1.5,b+'36')
 function point(u){return [440*u-220,38-130*sin(pi*u)]}
 for(let i=0;i<100;i++)line(...point(i/100),...point((i+1)/100),i<t*100?a:b+'55',4)
 for(const u of [0,1,t]){const [x,y]=point(u);ring(x,y,14,a,2);ring(x,y,7,b)}
 type(label,111,35);break
 case 7:
 ring(0,-18,101,b+'22',9);ring(0,-18,101,a,9,tau*(4*t%1))
 type(t<.75?String(3-Math.floor(4*t)):'GO',-13,96)
 type(label,124,31,a);break
 case 8:
 for(let i=5;i>0;i--)ring(0,-26,34*i+8*cos(q+i),a+'65',1)
 ctx.save();ctx.translate(0,-29+6*sin(q));ctx.rotate(.18*sin(q))
 box(-64,-110,128,220,b,20);box(-59,-105,118,210,bg,16)
 box(-19,-98,38,6,b,4);ring(0,-4,33,a);ring(0,-4,15,bg)
 box(-36,70,72,9,a,6);ctx.restore();type(label,126,36);break
 case 9:{
 const words=label.trim().split(/\s+/),i=Math.floor(t*words.length)%words.length
 type(label,-86,24,b)
 box(-245,-48,490,100,a,15);type(words[i],5,64,bg,448)
 box(-244,95,488,5,b+'44');box(-244,95,488*t,5,a);break}
 case 10:
 for(let i=0;i<180;i++){const z=i*tau/180,r=107+30*sin(7*z+q)+21*cos(q)
 ring(r*cos(z),r*sin(z),3+1.6*sin(z*11+q),i%3?a:b)}
 type(label,0,36,b,130);break
 case 11:
 box(-212,-132,424,211,b,12)
 for(let i=0;i<3;i++)ring(-192+i*14,-116,4,bg)
 box(-200,-100,90,165,bg,6)
 for(let i=0;i<4;i++)box(-188,-80+30*i,62,8,i===1?a:b+'66',3)
 for(let i=0;i<3;i++)box(-90,-86+22*i,240-i*38,10,bg+'44',4)
 box(-90,-2,136,48,bg,10);type('START',23,17,b,100,-22)
 const u=Math.max(0,cos(q));ring(-14+154*u,24+34*u,12,a);ring(-14+154*u,24+34*u,13,bg,2)
 if(t>.38&&t<.64)ring(-14,24,170*(t-.38),a,3)
 type(label,127,36);break
 }
 ctx.restore()
}
