'use strict'
;(()=>{
const {items,projects}=skillIndex
const $=s=>document.getElementById(s),gh='https://github.com/',home=gh+'shamimnasir/awesome-ai-video-skills',source=x=>gh+x.repo+'/blob/'+x.sha+'/'+x.path
const modes=['All skills','Remotion','HyperFrames','Other','With demos','Found on X','Community index']
const packs={
 'Launch a product':['hyperframes','product-launch-motion','website-to-hyperframes','repo-launch-video','launch-video'],
 'Add captions':['remotion-captions','camera-3d-captions','transcribe','scenario-caption-studio','captions'],
 'Create a lesson':['directing-stickman-videos','diagram-animation','whiteboard-animation','anything2explainer','vox-explainer'],
 'Edit a vlog':['rough-cut','vlog-pacing','broll','motion-overlays','youtube-export'],
 'Record a voiceover':['speech','text-to-speech','voice-isolator','music','sound-effects'],
 'Design motion':['motion-design','cinetic-studio','klik-cam','hyperframes-motion-reel','huashu-art-motion']
}
const tasks=[
 ['Captions & translation',/caption|subtit|dubbing|translate|transcri|speech-to-text|localiz/,'speech','Add two-line captions to a short interview. Keep names intact and check timing.'],
 ['Voice & sound',/voice|speech|music|audio|podcast|sfx|sound|dialogue|beat-sync/,'meter','Use my own 20-second recording. Keep dialogue clear and mark the moments that need sound.'],
 ['3D & Blender',/3d|blender|isometric|camera|klik-cam/,'cube','Plan a slow orbit around a small ceramic cup. Show the handle before the final frame.'],
 ['Charts & maps',/chart|map|infographic|diagram|data-viz/,'graph','Show the change between two locations using only my supplied data. Keep all labels legible.'],
 ['Titles & motion',/title|logo|motion-design|motion-graphics|animated|animation|overlay|kinetic|lower-thirds|figma|spring|after-effects|motion-|effectcraft|animate|cinetic|gsap/,'shape','Make the words “One more take” settle on the beat. Leave the last second still.'],
 ['Stories & lessons',/story|explainer|whiteboard|stickman|script|lesson|doodle|vox|educat/,'ink','Explain why the Moon has phases in three shots for a beginner. Check the science.'],
 ['Launches & ads',/launch|product-|marketing|commercial|ugc|ads?\b|promo|website|brand|walkthrough/,'screen','Show how my app turns a messy recording into a clean clip. Use only features shown in my footage.'],
 ['Cutting & export',/edit|render|export|vlog|broll|b-roll|ffmpeg|cut|clip|video-to|studio|cli\b|composit/,'cut','Use my three travel clips. Start with the strongest shot, cut a pause and check the final export.'],
 ['Shorts & social',/social|reel|short|youtube|wrapped|day-in|profile|posting|thumbnail/,'frames','Turn my project highlights into a vertical recap. Lead with the result and finish with a question.'],
 ['Planning & setup',/license|docs|best-practices|setup|upgrade|tool|saas|interactivity|prompt|workflow|dev-|registry|quality|review|specs/,'format','Check what I need before making my first 15-second product demo. Flag missing tools and costs.'],
 ['Video creation',/.*/,'frames','Plan a 15-second video of a bicycle ride at sunrise. Use a wide opening, a close-up and a final reveal.']
]
const command=x=>'npx skills add '+x.repo+' --skill '+x.name
const clean=n=>n.replace(/-/g,' ').replace(/\b\w/g,c=>c.toUpperCase()).replaceAll('Hyperframes','HyperFrames').replace(/\bAi\b/g,'AI').replace(/\b3d\b/g,'3D').replace(/\bCli\b/g,'CLI')
const key=x=>x.repo+'/'+x.name
const paid=x=>/^(elevenlabs|inference-sh|fal-ai-community|heygen-com\/skills|openai\/skills|scenario-labs|RunwayML)/i.test(x.repo)
const cost=x=>x.community?'Check requirements':paid(x)?'Service credits may apply':'Check app & AI costs'
const prompt=x=>'Help me use '+x.name+' from '+x.repo+'. '+(x.desc?x.desc+'. ':'')+x.task[3]+' Ask for the inputs you need first. Give me a simple plan and explain what this skill can actually do. If it is unavailable, tell me. Ask before installing anything, uploading media or using paid services.\nSource: '+source(x)
for(const [i,x] of items.entries()){
 x.task=tasks.find(t=>t[1].test(x.name));x.title=clean(x.name)
 x.visual=illustrations.get(x.name)&&/^(remotion-dev|heygen-com)/.test(x.repo)?illustrations.get(x.name):{kind:x.task[2],id:i+148,label:x.title}
}
const el=(p,tag,text,cls)=>{let e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;p.append(e);return e}
function btn(p,s,cb,cls){let e=el(p,'button',s,cls);e.onclick=cb;return e}
function link(p,s,url){let a=el(p,'a',s);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a}
function copy(p,label,value){btn(p,label,async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(value);b.textContent='Copied ✓';setTimeout(()=>b.textContent=label,1550)}catch{window.prompt('Copy the text below',value)}})}
const val=v=>v==null?-1:parseFloat(v)*(/m$/i.test(v)?1e6:/k$/i.test(v)?1e3:1)
let data={},mode='All skills',pack='',savedOnly=false,limit=18,filtered=[],previews=[],paused=matchMedia('(prefers-reduced-motion: reduce)').matches,clock=0,prev=0
let saved=new Set()
try{saved=new Set(JSON.parse(localStorage.getItem('directory-favorites-v1')||'[]'))}catch{}
const stats=x=>data.stats?.[x.repo]||projects[x.repo]
function gain(x){const a=stats(x).history||[],last=a.at(-1),base=last&&a.findLast(p=>{let d=(Date.parse(last[0])-Date.parse(p[0]))/86400000;return d>=6&&d<=8});return base?last[1]-base[1]:null}
const numeric=(x,k)=>k==='inst'?val(x.inst):k==='growth'?gain(x)??-Infinity:k==='recent'?Date.parse(stats(x).pushed)||-1:val(stats(x)[k])
const blocked=x=>stats(x).archived||data.missing?.some(([r,p])=>r===x.repo&&p===x.path)
const note=x=>x.community?'Community index · source only':x.group==='Other'?x.repo.split('/')[0]:x.group
function details(x){
 const p=$('inside');p.replaceChildren()
 el(p,'small',note(x),'label');el(p,'h2',x.title);el(p,'p',x.desc||'This entry was found in a public skill file. Review the instructions and requirements with the publisher.')
 link(p,'Source file ↗',source(x));link(p,'Project ↗',gh+x.repo);link(p,'Creator ↗',gh+x.repo.split('/')[0])
 if(x.demo)link(p,'Watch demo ↗',x.demo)
 if(projects[x.repo].x)link(p,'Discovery post on X ↗','https://x.com/'+projects[x.repo].x)
 const s=stats(x)
 el(p,'p',x.repo+' · '+(s.stars??'—')+' stars · '+(s.forks??'—')+' forks'+(s.pushed?' · Repo pushed '+s.pushed:'')+' · '+cost(x))
 if(x.inst)link(p,'≈ '+x.inst+' installs on skills.sh ↗','https://skills.sh/'+x.repo+'/'+x.name)
 el(p,'h3','1. Try a planning prompt');el(p,'pre',prompt(x));copy(p,'Copy prompt',prompt(x))
 el(p,'h3','2. Use the actual skill')
 if(blocked(x)||x.community)el(p,'p',blocked(x)?'The project is archived or the file moved. Review the current repository first.':'Only the source listing has been checked. Installation instructions are withheld until review.')
 else{
 el(p,'p','For a coding assistant such as Claude Code or Codex with a terminal. Read the source first. In a separate project folder with Node.js installed, list the available skills and confirm the exact name.')
 el(p,'code','npx skills add '+x.repo+' --list')
 el(p,'p','If the name matches, run this command, choose the assistant and project, then reopen your session. If the skill is missing, follow the project guide.')
 el(p,'code',command(x));copy(p,'Copy install command',command(x))
 }
 el(p,'p','An ordinary chat can help plan an edit. Installing files, rendering and model access depend on your app. Review licenses and fees first.')
 link(p,'Step-by-step guide ↗',home+'/blob/main/START.md');copy(p,'Copy card link',location.href.split('#')[0]+'#entry/'+key(x))
 $('detail').showModal();$('detail').scrollTop=0
}
function card(x){
 const c=el($('cards'),'article'),canvas=el(c,'canvas')
 canvas.width=480;canvas.height=270;canvas.setAttribute('aria-hidden','true');draw(canvas,x.visual,.42);previews.push([canvas,x.visual])
 const top=el(c,'div',null,'row')
 el(top,'small',note(x),'label')
 let fav=btn(top,saved.has(key(x))?'★ Saved':'☆ Save',()=>{
 if(saved.has(key(x)))saved.delete(key(x));else saved.add(key(x))
 try{localStorage.setItem('directory-favorites-v1',JSON.stringify([...saved]))}catch{}
 if(savedOnly)render();else{fav.textContent=saved.has(key(x))?'★ Saved':'☆ Save';fav.setAttribute('aria-pressed',saved.has(key(x)))}
 });fav.setAttribute('aria-pressed',saved.has(key(x)));fav.setAttribute('aria-label','Save '+x.title)
 el(c,'h3',x.title);link(c,x.repo,gh+x.repo)
 el(c,'p',x.desc||x.group+' · '+x.task[0]+'. Read the original skill file before use.')
 let s=stats(x);el(c,'small',(x.inst?'≈ '+x.inst+' installs':'Installs unavailable')+(s.stars!=null?'  ·  ★ '+s.stars+' repo stars':'')+(gain(x)!=null?'  ·  '+(gain(x)>=0?'+':'')+gain(x)+' this week':''))
 el(c,'small',blocked(x)?'Archived or moved':cost(x)+(s.pushed?' · Updated '+s.pushed:''))
 const actions=el(c,'div',null,'row');btn(actions,x.community?'View details':'Setup & install',()=>details(x),'cta');copy(actions,'Copy prompt',prompt(x))
 const links=el(c,'div',null,'row');link(links,'SKILL.md ↗',source(x));if(x.demo)link(links,'Watch demo ↗',x.demo)
}
function render(){
 const q=$('query').value.toLowerCase().trim().split(/\s+/),k=$('order').value
 filtered=items.filter(x=>(!pack||packs[pack].includes(x.name))&&(!savedOnly||saved.has(key(x)))&&showMode(x)&&(!$('task').value||x.task[0]===$('task').value)&&(!$('author').value||x.repo.split('/')[0]===$('author').value)&&q.every(w=>[x.name,x.title,x.repo,x.desc,x.group,x.task[0]].join(' ').toLowerCase().includes(w))&&(k!=='growth'||gain(x)>0))
 filtered.sort((a,b)=>k==='name'?a.name.localeCompare(b.name):numeric(b,k)-numeric(a,k)||Number(!!a.community)-Number(!!b.community)||a.name.localeCompare(b.name))
 for(let e of $('modes').children)e.setAttribute('aria-pressed',!pack&&e.textContent===mode)
 for(let e of $('sets').children)e.setAttribute('aria-pressed',pack===e.textContent)
 $('saved').setAttribute('aria-pressed',savedOnly)
 $('result').textContent=(pack?pack+' · ':'')+filtered.length+' results'
 $('rank').textContent=(k==='growth'?'Repo star gains over 6–8 days. ':'')+'Install estimates from skills.sh, 21 Dec 2026. GitHub stars and forks belong to the whole repo. '+(data.date?'Weekly check '+data.date+'.':'GitHub snapshot 21 Dec 2026.')+' Missing counts sort last. Previews are illustrations.'
 $('cards').replaceChildren();previews=[]
 filtered.slice(0,limit).forEach(card)
 if(!filtered.length)el($('cards'),'p',k==='growth'?'No measured gains for these filters yet. A full week of GitHub history is needed.':'No matches. Reset filters or try a different keyword.')
 $('more').hidden=filtered.length<=limit;$('bundle').disabled=!filtered.length
}
function showMode(x){return mode==='All skills'||mode===x.group||mode==='With demos'&&x.demo||mode==='Found on X'&&projects[x.repo].x||mode==='Community index'&&x.community}
function reset(m='All skills',p=''){
 mode=m;pack=p;limit=18;savedOnly=false
 for(const id of ['query','task','author'])$(id).value=''
 $('order').value='inst';render()
}
for(let m of modes)btn($('modes'),m,()=>reset(m))
for(let p of Object.keys(packs))btn($('sets'),p,()=>{reset('All skills',p);$('browse').scrollIntoView()})
for(let name of tasks.map(t=>t[0]))el($('task'),'option',name)
for(let a of [...new Set(items.map(x=>x.repo.split('/')[0]))].sort((a,b)=>a.localeCompare(b)))el($('author'),'option',a)
for(let id of ['query','task','order','author'])$(id).oninput=()=>{limit=18;render()}
$('more').onclick=()=>{limit+=18;render()}
$('reset').onclick=()=>reset()
$('saved').onclick=()=>{savedOnly=!savedOnly;limit=18;render()}
$('bundle').onclick=()=>{
 const text=filtered.map(x=>[x.title,x.repo,source(x),x.demo||'',prompt(x)].join('\n')).join('\n\n---\n\n')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));a.download='video-skill-list.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
for(let x of items.filter(x=>x.demo))link($('films'),'▶  '+x.title+'  ↗',x.demo)
for(let [name,body] of [['Submit a skill','Source file URL, creator, use case, requirements and costs'],['Share a demo','Skill, public demo URL, creator credit and permission'],['Request a skill','My goal, materials and preferred assistant']])link($('contribute'),name,home+'/issues/new?title='+encodeURIComponent(name+' — ')+'&body='+encodeURIComponent(body))
$('summary').textContent=items.length+' video skills'
$('scope').textContent=items.filter(x=>!x.community).length+' curated guides and '+items.filter(x=>x.community).length+' additional source listings across '+Object.keys(projects).length+' repositories.'
function route(){
 const h=location.hash.slice(1)
 if(h.startsWith('entry/')){const x=items.find(x=>key(x)===h.slice(6));if(x&&!$('detail').open)details(x)}
 if(['remotion','hyperframes','other','community-index','with-demos','found-on-x'].includes(h)){reset(modes.find(m=>m.toLowerCase().replaceAll(' ','-')===h));$('browse').scrollIntoView()}
}
function syncMotion(){$('motion').textContent=paused?'Play previews':'Pause previews'}
$('motion').onclick=()=>{paused=!paused;syncMotion()}
const hero=document.querySelector('#feature canvas')
function animate(now){
 requestAnimationFrame(animate)
 if(paused||$('detail').open||now-prev<50)return
 clock=(clock+Math.min(100,now-prev)/4000)%1;prev=now
 for(let [c,s] of [[hero,{visual:11,id:0,label:'Launch your app'}],...previews]){let r=c.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)draw(c,s,clock)}
}
{const q=new URLSearchParams(location.search||'').get('q');if(q)$('query').value=q}
draw(hero,{visual:11,id:0,label:'Launch your app'},.48);syncMotion();render();route();addEventListener('hashchange',route);requestAnimationFrame(animate)
if(location.protocol==='https:')fetch('https://raw.githubusercontent.com/shamimnasir/awesome-ai-video-skills/directory-metrics/weekly.json').then(r=>r.ok?r.json():null).then(d=>{if(d?.stats&&Array.isArray(d.missing)){data=d;render()}}).catch(()=>{})
})()
