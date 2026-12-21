const by=id=>document.getElementById(id), q=by('q'), src=by('source'),cat=by('category'),grid=by('cards')
const add=(root,tag,t='')=>{const e=document.createElement(tag);e.textContent=t;root.append(e);return e}
const hints={
 Shotcraft:'Describe the opening frame, camera path, change of speed and final hold.',
 HyperFrames:'Break down the layers, entrance timing, easing and exit.',
 'Explainer Video':'Plan three clear beats, with a short narration line and matching visual for each.',
 'Three.js':'Describe the camera, lighting and material settings, plus a simple alternative for a slower computer.'
}
function card([source,title,group,url,cover,clips,terms,seconds]){
 const el=add(grid,'article')
 const label=add(el,'small',source+' · '+group+(seconds?' · '+seconds+'s':''));label.className='label'
 const media=add(el,'div')
 function show(i){
  media.replaceChildren()
  const v=add(media,clips.length?'video':'img')
  v.onerror=()=>{const msg=add(media,'span','Preview unavailable · Open original below');msg.className='still';v.remove()}
  if(clips.length){
   v.controls=true;v.playsInline=true;v.muted=true;v.preload=cover?'none':'metadata'
   v.setAttribute('aria-label',title);if(cover)v.poster=cover
   v.src=clips[i];v.onplay=()=>grid.querySelectorAll('video').forEach(other=>{if(other!==v)other.pause()})
  }else{v.alt=title;v.loading='lazy';v.src=cover}
 }
 show(0)
 if(clips.length>1){
  const variants=add(el,'select');variants.setAttribute('aria-label','Shot variation')
  clips.forEach((u,i)=>variants.add(new Option(u.split('/').pop().split('.')[0].replaceAll('-',' '),i)))
  variants.onchange=()=>show(variants.selectedIndex)
 }
 add(el,'h3',title)
 const row=add(el,'div');row.className='row'
 const link=add(row,'a',source==='Shotcraft'?'Shot instructions ↗':source==='HyperFrames'?'Open original ↗':'Live demo ↗')
 link.href=url;link.target='_blank';link.rel='noopener noreferrer'
 const d=add(el,'details');add(d,'summary','Get a prompt')
 const box=add(d,'textarea');box.rows=7;box.setAttribute('aria-label','Prompt for '+title)
 box.value='Help me make an original '+(seconds||6)+'-second edit inspired by “'+title+'” ('+source+', '+group+'). Reference: '+url+'. If you cannot see it, ask for a screenshot. Ask what I am making, my editing app and my screen format. '+hints[source]+' Give me timed steps in plain English. Start with free tools and flag any paid steps before I begin.'
 const copy=add(d,'button','Copy prompt')
 copy.onclick=async()=>{try{await navigator.clipboard.writeText(box.value);copy.textContent='Copied'}catch{box.select();copy.textContent='Select and copy manually'}}
}
for(const s of Object.keys(hints))src.add(new Option(s,s))
function categories(){
 cat.length=1
 for(const c of [...new Set(visuals.filter(r=>!src.value||r[0]===src.value).map(r=>r[2]))].sort())cat.add(new Option(c,c))
}
let limit=12
function render(reset=true){
 if(reset){grid.replaceChildren();limit=12}
 if(location.protocol.startsWith('http')){
  const url=new URL(location.href)
  for(const [name,value] of [['source',src.value],['q',q.value],['category',cat.value]])value?url.searchParams.set(name,value):url.searchParams.delete(name)
  history.replaceState(null,'',url)
 }
 const words=q.value.trim().toLowerCase().split(/\s+/)
 const found=visuals.filter(([s,t,c,,,,k])=>(!src.value||src.value===s)&&(!cat.value||cat.value===c)&&words.every(w=>[s,t,c,k].join(' ').toLowerCase().includes(w)))
 found.slice(grid.children.length,limit).forEach(card)
 by('next').hidden=limit>=found.length
 by('matches').textContent=found.length?grid.children.length+' of '+found.length+' examples':'No matches. Try a shorter search or reset the filters.'
}
src.onchange=()=>{categories();render()}
q.oninput=cat.onchange=()=>render()
by('clear').onclick=()=>{q.value=src.value='';src.onchange()}
by('next').onclick=()=>{limit+=12;render(false)}
const params=new URLSearchParams(location.search)
src.value=params.get('source')||''
q.value=params.get('q')||''
categories();cat.value=params.get('category')||'';render()
if(location.hash==='#picks')by('picks').scrollIntoView()
