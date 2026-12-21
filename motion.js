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
 if(recipe.kind){
 const {kind,label,id}=recipe,k=id%7,u=.5-.5*cos(q),v=sin(q),p=2+k%4
 const row=(n,f)=>{for(let i=0;i<n;i++)f(i)}
 const soft=a+'42'
 const graph=(i)=>-28+65*sin(i*.4+q)*cos(i*.07*k)
 ctx.save();ctx.translate(0,-30)
 const zoom=1+.035*sin(q+id*2.4)
 ctx.scale(zoom,zoom)
 switch(kind){
 case 'cut':
 row(3,j=>{
 const trim=recipe.name==='lossless-cut'?u*75:0
 let x=-224+trim
 row(4,i=>{
 const size=(i===3?224-trim-x:72+((i+j+k)%3)*25+12*sin(q+i+j)-trim/2)
 box(x,-83+j*60,size-6,47,[soft,a,b][(i+j+k)%3],6)
 x+=size
 })})
 line(-222+444*t,-104,-222+444*t,104,b,4);ring(-222+444*t,-104,8,b);break
 case 'screen':
 box(-193,-103,386,208,b,14);box(-184,-94,368,190,bg,10)
 if(['vlc','mpv','video.js','plyr','player','obs-studio','remotion-studio','hyperframes-cli'].includes(recipe.name)){
 ring(0,-12,43+4*v,a);type('▶',-11,36,bg,60,3)
 if(recipe.name==='obs-studio'){ring(124,21,39,b);ring(124,13,13,bg);box(100,30,48,17,bg,8);ring(-150,-65,8,'#ff5858')}
 }else{
 row(recipe.name==='duo'?2:3,i=>{const w=recipe.name==='duo'?166:110
 box(-168+i*(w+4),-72,w,110+12*sin(q+i),i===Math.floor(t*3)?a:soft,9)})
 ring(-132+264*u,10+30*v,11,b)}
 box(-162,68,324,6,soft);box(-162,68,324*t,6,a);break
 case 'format':
 row(2,i=>{const r=i?58+3*k:94
 box((i?155:-155)-r,-r,2*r,2*r,i?a:b,14)
 row(3,j=>box((i?155:-155)-r*.65,(j-1)*r*.32,r*(1.3-j*.21),8,bg,4))})
 row(3,i=>type('›',0,62,i===Math.floor(t*3)?b:a,44,-36+i*36+6*v));break
 case 'speech':
 row(45,i=>{const h=7+39*Math.abs(sin(i*.54+k)*cos(i*.19+q));box(i*10-223,-58-h/2,6,h,a,3)})
 row(3,i=>{const on=i===Math.floor(t*3);box(-235+i*158,0,152,65,on?a:soft,9)
 type(['Say','it','clearly'][i],34,32,on?bg:b,144,-159+i*158)})
 box(-235,84,470*t,4,b);break
 case 'route':
 row(22,i=>line(-296+i*28,-119,-256+i*28,120,soft))
 row(8,i=>line(-300,-104+i*30,300,-104+i*30,soft))
 {const y=x=>56*cos(x*.033+k)-x*.19
 row(100,i=>{let x=-220+i*4.4;line(x,y(x),x+4.4,y(x+4.4),i<100*t?a:b,5)})
 row(p+1,i=>{let x=-220+440*i/p;ring(x,y(x),11,b);ring(x,y(x),5,bg)})
 let x=-220+440*t;ring(x,y(x),21,a);ring(x,y(x),10,bg)}break
 case 'meter':
 row(35,i=>{let h=10+93*Math.abs(sin(q+i*.2)*cos(i*.4+k))
 if(recipe.name==='audacity')h*=1-u*.78
 box(i*13-226,-h,9,2*h,i%p?a:b,4)});break
 case 'notes':
 row(5,i=>line(-214,-70+i*35,214,-70+i*35,soft,3))
 row(8,i=>{const x=-183+i*52,y=70-((i*p+i*i)%5)*35,c=i===Math.floor(t*8)?b:a
 ring(x,y,i===Math.floor(t*8)?16:11,c);line(x+9,y,x+9,y-52,c,5)})
 line(-210+t*420,-104,-210+t*420,106,b,2);break
 case 'cube':
 if(recipe.name==='cesium'){
 ring(0,0,112,a,4)
 row(8,i=>{ctx.beginPath();ctx.ellipse(0,0,Math.abs(111*cos(q+i*.4)),111,0,0,tau);ctx.stroke()})
 ring(108*cos(q),48*sin(q),10,b);break}
 {const point=i=>{let angle=q+(i%4)*pi/2;return [116*cos(angle),(i<4?-61:61)+(28+3*k)*sin(angle)]}
 row(8,i=>{line(...point(i),...point(i%4===3?i-3:i+1),i<4?a:b,5)
 if(i<4)line(...point(i),...point(i+4),a,4);ring(...point(i),7,b)})}break
 case 'graph':
 row(5,i=>line(-222,-96+i*47,222,-96+i*47,soft,2))
 row(28,i=>{let x=-224+i*16;line(x,graph(i),x+16,graph(i+1),a,5)
 if(i%p===0)ring(x,graph(i),8,b)});break
 case 'frames':
 row(6,i=>{const x=-219+i%3*150,y=-104+Math.floor(i/3)*108
 box(x,y,138,99,i===Math.floor(t*6)?b:soft,7)
 ring(x+42+20*cos(q+i),y+35,16,a)
 box(x+9,y+72,120,16+i%p,bg,4)});break
 case 'ink':
 row(85,i=>{const angle=i*tau/84,r=83+29*sin(p*angle+q)
 ring(1.6*r*cos(angle),r*sin(angle),3+5*((i/85+t)%1),i%p?a:b)});break
 case 'sprite':
 row(14,i=>box(-300+((i+t)*44)%616,85,39,14,soft))
 {let x=120*v,y=12-91*Math.abs(v)
 if(recipe.name==='opencv')box(x-65,y-65,130,130,soft,4)
 ;['0011100','0111110','1101011','1111111','0111110',v>0?'1100010':'0100011'].forEach((s,j)=>row(7,i=>{if(s[i]==='1')box(x+i*14-49,y+j*14-40,14,14,j<4?a:b)}))}break
 case 'shape':
 row(p+1,i=>{ctx.save();ctx.translate((i-p/2)*340/p,55*sin(q+i));ctx.rotate(q+i)
 box(-31,-31,62,62,i%2?a:b,6+i*4);ctx.restore()});break
 }
 ctx.restore();type(label,123,37,b,552)
 ctx.restore();return
 }
 switch(recipe.visual){
 case 0:
 if(recipe.title==='Neon sign'){
  const lit=t>.19||(t>.05&&t<.09)||(t>.13&&t<.16)
  for(let y=-166;y<180;y+=28)line(-320,y,320,y,b+'0d')
  ctx.shadowColor=a;ctx.shadowBlur=lit?(24+8*sin(q))*s:0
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
  box(-150,132,300*t,4,a,2)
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

// A named illustration for each external card. No remote assets or tool execution.
const illustrations=new Map()
function illustrate(kind,rows){
 for(const row of rows.split('\n')){
  const [name,label]=row.split('|')
  if(illustrations.has(name))throw Error('Duplicate preview '+name)
  illustrations.set(name,{kind,label,id:illustrations.size})
 }
}
illustrate('cut',`remotion-best-practices|Scene plan
remotion-create|First sequence
remotion-markup|Picture + title
remotion-multimedia|Picture + sound
media-use|Voice + music
reverse-any-video|Separate layers
shotcut|Cut to music
kdenlive|Three tracks
openshot-qt|Crossfade
olive|Arrange clips
OpenTimelineIO|Transfer edits
moviepy|Repeat the cut
OpenMontage|Storyboard
PySceneDetect|Scene changes
lossless-cut|Trim ends
auto-editor|Remove pauses
pydub|Split voiceover`)
illustrate('screen',`remotion-studio|Preview
remotion-saas|Video queue
remotion-interactivity|Change the title
remotion-docs|Find an answer
remotion-license|Check usage
hyperframes|Page to video
hyperframes-cli|Playback check
slideshow|Next slide
duo|Two screens
x-posting-license|Creator profile
obs-studio|Screen + camera
vlc|Play a file
mpv|Frame step
video.js|Web playback
plyr|Player controls
player|Custom player
motion|Menu motion
rive-wasm|Interactive button
MediaInfo|File details`)
illustrate('format',`remotion-render|Edit → MP4
remotion-upgrade|Old → New
remotion-to-hyperframes|Transfer motion
HandBrake|Smaller MP4
FFmpeg|MOV → MP4
ffmpeg-python|Filter chain
ffmpeg.wasm|Browser export
mediabunny|Audio + video
gpac|Stream segments
ImageMagick|Batch resize
libvips|Large → Small
sharp|Cover resize
libavif|Image → AVIF
OpenImageIO|Convert stills
pysubs2|SRT → ASS
libsndfile|WAV → Audio
opus|Compress sound
flac|Lossless copy`)
illustrate('speech',`remotion-captions|Follow the words
camera-3d-captions|Depth in text
agent-wrapped|Chat highlights
session-story|From a chat
subtitleedit|Sync the line
whisper|Speech to text
faster-whisper|Quick transcript
whisper.cpp|Local transcript
whisperX|Time each word
vosk-api|Offline speech
Montreal-Forced-Aligner|Match the script
libass|Styled subtitles
srt|Edit a line
whisper-timestamped|Word timing
pyannote-audio|Who speaks next
silero-vad|Detect speech`)
illustrate('route',`remotion-maps|City to city
maplibre-gl-js|Follow the route
geopandas|Map regions
turf|Trip distance
deck.gl|Location clusters
Leaflet|Route stops
mapbox-gl-js|Pan the map`)
illustrate('meter',`audacity|Clean voice
librosa|Beat finder
essentia|Rhythm analysis
pedalboard|Audio effects
ardour|Mix voices
demucs|Vocal isolation
spleeter|Voice + backing
numpy|Sample values
shaka-packager|Stream sizes
hls.js|Live signal
shaka-player|Network speed
vmaf|Detail check`)
illustrate('notes',`prod-by-claude|Build a song
lmms|Melody loop
MuseScore|Sheet music
hydrogen|Drum pattern`)
illustrate('cube',`blender|Turntable
three.js|Web scene
Babylon.js|3D space
react-three-fiber|Scene layout
drei|Camera orbit
glTF-Validator|Inspect mesh
glTF-Sample-Assets|Sample model
glTF-Transform|Simplify mesh
draco|Compress mesh
cesium|Globe flight`)
illustrate('graph',`motion-canvas|Build a diagram
manim|Sine wave
d3|Data points
vega|Data layers
vega-lite|Compare views
echarts|Dashboard trend
Chart.js|Line chart
plotly.js|Inspect values
matplotlib|Graph sequence`)
illustrate('frames',`day-in-my-life|A day in frames
vox-explainer|Photo collage
Pillow|Contact sheet
scikit-image|Spot changes
PyAV|Single frame
imageio|Frame sequence
Natron|Composite layers
OpenColorIO|Match colors
OpenEXR|Highlight detail
style-sampling|Color palette
hyperframes-registry|Transition pack
remotion-elements|Graphic library`)
illustrate('ink',`p5-paint-animation|Brush strokes
pencil|Pencil sketch
krita|Paint a scene
opentoonz|Draw a loop
paper.js|Curved path
processing4|Pattern study
p5.js|Generative art
postprocessing|Light trails`)
illustrate('sprite',`aseprite|Pixel walk
LibreSprite|Sprite loop
godot|Platform jump
bevy|Jump on cue
pixijs|Side scroll
synfig|Moving parts
opencv|Track a subject`)
illustrate('shape',`figma|Design in motion
pixel2motion|Logo lift
lottie-web|Vector loop
anime|Shape motion
react-spring|Spring bounce
GSAP|Timed sequence
fabric.js|Resize objects
konva|Move a layer
svg.js|Logo pieces`)
