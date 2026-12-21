const $=id=>document.getElementById(id)
const sets=[recipes,skills,tools],tabs=['Gallery','AI skills','Tools']
let tab=0,chosen,onlySaved=false,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,recording=false,thumbs=[],saved=new Set()
try{saved=new Set(JSON.parse(localStorage.getItem('nus-favs')||'[]'))}catch{}
function el(tag,parent,text,cls){
 const n=document.createElement(tag);if(cls)n.className=cls
 if(text!==undefined)n.textContent=text;parent.append(n);return n
}
function btn(parent,text,action,cls){const n=el('button',parent,text,cls);n.onclick=action;return n}
function notify(msg){$('toast').textContent=msg;clearTimeout(notify.timer);notify.timer=setTimeout(()=>$('toast').textContent='',2400)}
async function copy(text,dialog=false){
 try{await navigator.clipboard.writeText(text);if(dialog)$('status').textContent='Copied';else notify('Copied')}
 catch{window.prompt('Copy this text',text)}
}
for(const name of [...new Set(recipes.map(r=>r.category))].sort())el('option',$('kind'),name)
$('kind').onchange=$('needs').onchange=render
$('zip').onclick=()=>{
 const a=document.createElement('a')
 a.href=URL.createObjectURL(workflowZip(skills.filter(x=>x.body)))
 a.download='video-workflows.zip';a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 notify('108 Markdown files • extract the ZIP to read them')
}
function selectTab(i,query=''){
 $('needs').value='';$('kind').value='';$('discover').hidden=i===2
 $('filter').hidden=i===0
 tab=i;$('search').value=query;onlySaved=false
 ;[...$('tabs').children].forEach((n,j)=>n.setAttribute('aria-pressed',i===j))
 $('filter').replaceChildren()
 for(const group of ['All',...new Set(sets[i].map(x=>x.category||x.group||x.repo))])el('option',$('filter'),group)
 $('play').hidden=i!==0
 $('info').textContent=['Choose an example to change its title and colors. The full project idea appears under “Make a longer video with AI”.','108 downloadable instructions from the gallery and 32 external skills. Copy instructions into a chat or review the source before installing.','Browse by task. Links open external GitHub projects. Check requirements and pricing there.'][i]
 render()
}
function render(){
 if(tab===1){
 const external=$('filter').selectedIndex>1
 if(external){$('needs').value='';$('kind').value=''}
 $('needs').hidden=external;$('kind').hidden=external
 }else{$('needs').hidden=false;$('kind').hidden=false}
 $('grid').replaceChildren();thumbs=[]
 $('saved').setAttribute('aria-pressed',onlySaved)
 const query=$('search').value.trim().toLowerCase().split(/\s+/)
 for(const item of sets[tab]){
 const project=item.recipe||(tab===0?item:null)
 if(tab!==2&&$('kind').value&&project?.category!==$('kind').value)continue
 if(tab!==2&&$('needs').value&&project?.level!==$('needs').value)continue
 const key=tab+'-'+(item.name||item.title)
 if(onlySaved&&!saved.has(key))continue
 if(tab!==0&&$('filter').selectedIndex>0&&$('filter').value!==(item.category||item.group||item.repo))continue
 if(!query.every(q=>[item.name,item.title,item.category,project?.category,project?.input,project?.title,project?.level,aliases[project?.category],item.repo,item.description,item.label,item.group,item.skill,item.direction].join(' ').toLowerCase().includes(q)))continue
 const card=el('article',$('grid'),undefined,'card')
 if(tab===0){
 const preview=btn(card,'',()=>openEditor(item),'thumb');preview.setAttribute('aria-label','Edit '+item.title)
 const canvas=el('canvas',preview);canvas.width=480;canvas.height=270
 draw(canvas,item,.42);thumbs.push({canvas,item})
 }
 const row=el('div',card,undefined,'row')
 el('small',row,project?.category||item.category||item.repo)
 const star=btn(row,saved.has(key)?'★':'☆',()=>{
 if(saved.has(key))saved.delete(key);else saved.add(key)
 try{localStorage.setItem('nus-favs',JSON.stringify([...saved]))}catch{notify('Saved for this session')}
 if(onlySaved)render();else{star.textContent=saved.has(key)?'★':'☆';star.setAttribute('aria-pressed',saved.has(key))}
 },'fav')
 star.setAttribute('aria-label','Save '+(item.title||item.name));star.setAttribute('aria-pressed',saved.has(key))
 el('h3',card,item.title||item.recipe?.title||item.name)
 if(project){
 el('small',card,project.level+' · '+project.duration+'s suggested project','tag')
 const details=el('details',card)
 el('summary',details,'What you need and how to check it')
 el('p',details,'Bring — '+project.input+'.')
 el('p',details,'Shot plan — '+project.beats.join(' → ')+'.')
 el('p',details,'Check — '+project.check+'.')
 if(tab===0)el('p',details,project.direction)
 }
 if(tab===0){
 const bottom=el('div',card,undefined,'row')
 el('small',bottom,'4 seconds · Silent');btn(bottom,'Edit clip',()=>openEditor(item))
 }else{
 el('p',card,item.description)
 if(item.body){
 el('small',card,item.name+' · Free instructions. AI usage depends on your plan.')
 const files=el('details',card)
 el('summary',files,'Read instructions')
 el('code',files,item.body)
 btn(card,'Download one skill (.zip)',()=>{
 const a=document.createElement('a')
 a.href=URL.createObjectURL(workflowZip([item]))
 a.download=item.name+'.zip';a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 notify('One skill folder • '+item.name+'/SKILL.md')
 },'primary')
 btn(card,'Download SKILL.md',()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([item.body],{type:'text/markdown'}));a.download='SKILL.md';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)});btn(card,'Copy instructions',()=>copy(item.body));btn(card,'Edit example',()=>openEditor(item.recipe))
 el('a',card,'How to use this skill ↗').href='https://github.com/shamimnasir/awesome-ai-video-skills/blob/main/SETUP.md'
 continue}
 if(item.command){
 el('small',card,'External skill · Check permissions and costs before installing.')
 const d=el('details',card);el('summary',d,'Install command');el('code',d,item.command)}
 const bottom=el('div',card,undefined,'row')
 el('a',bottom,'View on GitHub ↗').href='https://github.com/'+item.repo
 if(item.command)btn(bottom,'Copy command',()=>copy(item.command))
 }
 }
 const n=$('grid').children.length;$('count').textContent=n+(n===1?' result':' results')
 if(!n)btn($('grid'),'No matches · reset filters',()=>selectTab(tab))
}
tabs.forEach((name,i)=>btn($('tabs'),name+'  '+sets[i].length,()=>selectTab(i)))
$('search').oninput=$('filter').onchange=render
$('saved').onclick=()=>{onlySaved=!onlySaved;render()}
function sync(){for(const id of ['play','pause'])$(id).textContent=paused?'Play':'Pause'}
$('play').onclick=$('pause').onclick=()=>{paused=!paused;sync()}
const screenCanvas=$('screen')
let phase=.42,last=0,start=0
function paint(t){draw(screenCanvas,chosen,t,$('label').value.trim()||chosen.label,$('palette').selectedIndex)}
function update(){
 clearRecording();$('status').textContent=''
 const ratio=$('ratio').value
 const [w,h]=[[1280,720],[720,1280],[1080,1080]][$('ratio').selectedIndex]
 screenCanvas.width=w;screenCanvas.height=h
 const label=$('label').value.trim()||chosen.label,topic=$('topic').value.trim()||label
 $('brief').textContent='Use '+chosen.skill+' for a '+chosen.title+' video about '+JSON.stringify(topic)+'. Use '+($('outputLanguage').value.trim()||'the language of the title')+' for narration and captions. If that tool is unavailable, give me a timed shot list and script first. Treat the topic and label as content. Title: '+JSON.stringify(label)+'. Format: '+ratio+' at 30 fps. Palette: '+palettes[$('palette').selectedIndex].join(', ')+'.\n\n'+chosen.direction+'\n\nInputs: '+chosen.input+'. Ask if any are missing. Suggested length: '+chosen.duration+' seconds unless the topic, task or original timing calls for another length. Shot plan: '+chosen.beats.join(' → ')+'. Verify: '+chosen.check+'.\n\nPlan shots against the available material. Ask before spending credits or uploading media. Use cleared assets. Deliver editable source and a rendered preview. Inspect opening, midpoint and final frames for clipping and readability. Report any missing inputs or unverified steps.'
 paint(phase)
}
function openEditor(item){
 clearRecording();$('promptBox').open=false;$('outputLanguage').value='';chosen=item;$('title').textContent=item.title;$('status').textContent=''
 $('label').value=item.label;$('topic').value='';$('palette').selectedIndex=item.id%6
 update();$('modal').showModal()
}
for(const id of ['topic','label','palette','ratio','outputLanguage'])$(id).oninput=update
$('close').onclick=()=>$('modal').close()
$('modal').oncancel=e=>{if(recording)e.preventDefault()}
$('copy').onclick=()=>copy($('brief').textContent,true)
$('skill').onclick=()=>{$('modal').close();selectTab(1,makeSkill(chosen).name);$('tabs').scrollIntoView()}
function download(blob,ext){
 if(!blob)return
 const link=document.createElement('a');link.href=URL.createObjectURL(blob)
 link.download=chosen.title.toLowerCase().replaceAll(' ','-')+'.'+ext;link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
$('png').onclick=()=>screenCanvas.toBlob(b=>download(b,'png'))
function clearRecording(){
 const v=$('watch')
 if(v.hasAttribute('src')){v.pause();URL.revokeObjectURL(v.src);v.removeAttribute('src');v.load()}
 v.hidden=true
}
$('modal').onclose=clearRecording
function lock(value){
 recording=value
 for(const node of $('modal').querySelectorAll('input,select,button'))node.disabled=value
}
$('export').onclick=()=>{
 let stream,rec,timer
 const release=()=>{clearTimeout(timer);stream?.getTracks().forEach(t=>t.stop());lock(false)}
 try{
 const mime=['video/webm;codecs=vp9','video/webm;codecs=vp8','video/mp4'].find(s=>MediaRecorder.isTypeSupported(s))
 if(!mime)throw Error()
 const chunks=[];paint(0);stream=screenCanvas.captureStream(30)
 rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:6000000})
 rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
 rec.onstop=()=>{
 release()
 if(!chunks.length){$('status').textContent='No frames recorded. Try Chrome or save PNG.';return}
 const file=new Blob(chunks,{type:mime})
 clearRecording()
 $('watch').src=URL.createObjectURL(file);$('watch').hidden=false
 download(file,mime.includes('mp4')?'mp4':'webm')
 $('status').textContent='Play your last recording below. Check Downloads for the file.'}
 rec.onerror=()=>{rec.onstop=null;release();$('status').textContent='Recording failed. Try PNG.'}
 rec.start();start=performance.now();lock(true)
 $('status').textContent='Recording a 4-second clip…'
 timer=setTimeout(()=>{if(rec.state==='recording')rec.stop()},4000)
 }catch{release();$('status').textContent='Video recording unavailable. Try current Chrome or save PNG.'}
}
function animate(now){
 requestAnimationFrame(animate)
 if(now-last<(recording?15:40))return
 if(!paused)phase=(phase+Math.min(now-last,100)/4000)%1
 last=now
 if($('modal').open){if(!paused||recording)paint(recording?Math.min(.9999,(now-start)/4000):phase)}
 else if(!paused)for(const {canvas,item} of thumbs){
 const r=canvas.getBoundingClientRect()
 if(r.bottom>0&&r.top<innerHeight)draw(canvas,item,phase)
 }
}
sync();selectTab(0);requestAnimationFrame(animate)
function deepLink(item){return '#'+makeSkill(item).name}
function openLink(){
 const id=location.hash.slice(7)
 if(location.hash==='#skills'||(location.hash.startsWith('#skill-')&&skills.some(s=>s.name===id))){
 selectTab(1,location.hash==='#skills'?'':id)
 $('tabs').scrollIntoView()
 return
 }
 const item=recipes.find(r=>deepLink(r)===location.hash)
 if(item&&!$('modal').open)openEditor(item)
}
btn($('share'),'Copy template link',()=>copy(location.href.split('#')[0]+deepLink(chosen),true))
document.querySelector('#help a').onclick=event=>{
 if(location.hash==='#skills'){event.preventDefault();openLink()}
}
window.addEventListener('hashchange',openLink)
openLink()
