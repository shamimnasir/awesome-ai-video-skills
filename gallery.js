const $=id=>document.getElementById(id)
const sets=[recipes,skills,tools],tabs=['Clip ideas','Video plans','Editing tools']
let tab=0,chosen,onlySaved=false,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,recording=false,thumbs=[],saved=new Set()
try{saved=new Set(JSON.parse(localStorage.getItem('nus-favs')||'[]'))}catch{}
function el(tag,parent,text,cls){
 const n=document.createElement(tag);if(cls)n.className=cls
 if(text!==undefined)n.textContent=text;parent.append(n);return n
}
function btn(parent,text,action,cls){const n=el('button',parent,text,cls);n.onclick=action;return n}
function notify(msg){$('toast').textContent=msg;clearTimeout(notify.timer);notify.timer=setTimeout(()=>$('toast').textContent='',2400)}
async function copy(text,dialog=false){
 try{await navigator.clipboard.writeText(text);if(dialog)$('status').textContent='Copied. Paste it into your chat or message.';else notify('Copied. Paste it into your AI chat and add your topic.')}
 catch{window.prompt('Copy this text',text)}
}
for(const name of [...new Set(recipes.map(r=>r.category))].sort())el('option',$('kind'),name)
$('kind').onchange=$('needs').onchange=render
$('zip').onclick=()=>{
 const a=document.createElement('a')
 a.href=URL.createObjectURL(workflowZip(skills.filter(x=>x.body)))
 a.download='video-workflows.zip';a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 notify('Open the ZIP in Downloads to find your 108 video plans.')
}
function selectTab(i,query=''){
 $('needs').value='';$('kind').value='';$('discover').hidden=i===2
 $('filter').hidden=i===0
 tab=i;$('search').value=query;onlySaved=false
 ;[...$('tabs').children].forEach((n,j)=>n.setAttribute('aria-pressed',i===j))
 $('filter').replaceChildren()
 for(const group of ['All',...new Set(sets[i].map(x=>x.category||x.group||x.repo))]){
 const names={'Original workflows':'Ready to copy','remotion-dev/skills':'Remotion extras','heygen-com/hyperframes':'HyperFrames extras','heygen-com/hyperframes-community-skills':'Community extras'}
 el('option',$('filter'),names[group]||group).value=group
 }
 $('play').hidden=false
 $('info').textContent=['Pick a sample to change its words, colors and shape. Each download is 4 seconds long.','Tap any of the first 108 previews to edit a clip, or copy its plan into your AI chat. The 32 extras show illustrations and need separate setup.','Animations illustrate each tool’s purpose. Some tools need technical help. Check each tool’s price before you download it.'][i]
 $('search').placeholder=['Try “podcast”, “travel” or “captions”','Find a plan for your next video','Try “record”, “music” or “subtitles”'][i]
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
 if(!query.every(q=>[item.name,item.title,item.category,project?.category,project?.display,project?.input,project?.title,project?.level,aliases[project?.category],item.repo,item.description,item.label,item.group,item.skill,item.direction].join(' ').toLowerCase().includes(q)))continue
 const card=el('article',$('grid'),undefined,'card')
 const scene=project||illustrations.get(item.name)
 if(scene){
 const preview=project?btn(card,'',()=>openEditor(project),'thumb'):el('div',card,undefined,'thumb')
 if(project)preview.setAttribute('aria-label','Edit '+project.display)
 else preview.setAttribute('aria-hidden','true')
 const canvas=el('canvas',preview);canvas.width=480;canvas.height=270
 draw(canvas,scene,.42);thumbs.push({canvas,item:scene})
 }
 const row=el('div',card,undefined,'row')
 el('small',row,project?.category||item.category||'Extra setup needed')
 const star=btn(row,saved.has(key)?'★':'☆',()=>{
 if(saved.has(key))saved.delete(key);else saved.add(key)
 try{localStorage.setItem('nus-favs',JSON.stringify([...saved]))}catch{notify('Saved for this session')}
 if(onlySaved)render();else{star.textContent=saved.has(key)?'★':'☆';star.setAttribute('aria-pressed',saved.has(key))}
 },'fav')
 star.setAttribute('aria-label','Save '+(project?.display||item.app||item.name));star.setAttribute('aria-pressed',saved.has(key))
 el('h3',card,project?.display||item.app||item.description)
 if(project){
 el('p',card,project.direction)
 if(tab===1)el('small',card,'Suggested edit · '+project.duration+' seconds','tag')
 const details=el('details',card)
 el('summary',details,'What to prepare')
 el('p',details,'You’ll need — '+project.input+'.')
 el('p',details,project.beats.join(' → ')+'.')
 el('p',details,'Before you post, '+project.check.charAt(0).toLowerCase()+project.check.slice(1)+'.')

 }
 if(tab===0){
 const bottom=el('div',card,undefined,'row')
 el('small',bottom,'4 seconds · Silent');btn(bottom,'Edit clip',()=>openEditor(item))
 }else{
 if(!project)el('p',card,item.app?item.description:item.command?item.name+' · '+item.repo:item.name+' · Check setup before you start.')
 if(item.body){
 btn(card,'Copy for AI chat',()=>copy(creatorPrompt(project)),'primary')
 btn(card,'Edit a 4-second sample',()=>openEditor(project))
 const files=el('details',card)
 el('summary',files,'Read the message before copying')
 el('p',files,creatorPrompt(project))
 const extras=el('details',card)
 el('summary',extras,'Save this plan for later')
 el('p',extras,'Choose the ZIP to keep the plan in its own folder. Choose the text file to read it in a text editor. You can skip both and just copy the message.')
 btn(extras,'Download this plan (.zip)',()=>{
 const a=document.createElement('a')
 a.href=URL.createObjectURL(workflowZip([item]))
 a.download=item.name+'.zip';a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 notify('Look in Downloads for '+item.name+'.zip')
 })
 btn(extras,'Save text file (SKILL.md)',()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([item.body],{type:'text/markdown'}));a.download='SKILL.md';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)})
 el('a',card,'How to use this with AI ↗').href='https://github.com/shamimnasir/awesome-ai-video-skills/blob/main/SETUP.md'
 continue}
 if(item.command){
 el('small',card,'From another team. Review access and fees first.')
 const d=el('details',card);el('summary',d,'Advanced setup');el('code',d,item.command);btn(d,'Copy setup command',()=>copy(item.command))}
 const bottom=el('div',card,undefined,'row')
 el('a',bottom,item.app?'Find the app on GitHub ↗':'Visit the project ↗').href='https://github.com/'+item.repo
 
 }
 }
 const n=$('grid').children.length;$('count').textContent=n+(n===1?' result':' results')
 if(!n)btn($('grid'),onlySaved?'No saved items here yet. Show all':'No matches. Clear my search',()=>selectTab(tab))
}
tabs.forEach((name,i)=>btn($('tabs'),name+'  '+sets[i].length,()=>{selectTab(i);history.replaceState(null,'',['#clips','#skills','#tools'][i])}))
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
 $('brief').textContent=creatorPrompt(chosen,[
 'My topic is '+JSON.stringify(topic)+'. My title is '+JSON.stringify(label)+'.',
 'Write captions and any voiceover in '+($('outputLanguage').value.trim()||'the language of my title')+'.',
 'Use a '+({'9:16':'vertical','1:1':'square','16:9':'wide'})[ratio]+' picture ('+ratio+') and the '+$('palette').value+' color theme.'
 ].join(' '))
 paint(phase)
}
function openEditor(item){

 clearRecording();$('promptBox').open=false;$('outputLanguage').value='';chosen=item;$('title').textContent=item.display;$('status').textContent=''
 const example={'Credit roll':' | Sam Lee | Eva Silva | Alex Park','Myth check':' | Bats are blind. | Bats can see.'}[item.title]||''
 $('label').maxLength=example?180:60
 $('label').value=item.label+example;$('topic').value='';$('palette').selectedIndex=item.id%6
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
$('modal').onclose=()=>{
 clearRecording()
 if(location.hash.startsWith('#video-'))history.replaceState(null,'',['#clips','#skills','#tools'][tab])
}
function lock(value){
 recording=value
 for(const node of $('modal').querySelectorAll('input,select,button'))node.disabled=value
}
$('export').onclick=()=>recordClip(false)
function recordClip(retry){
 let stream,rec,timer
 const release=()=>{clearTimeout(timer);stream?.getTracks().forEach(t=>t.stop());lock(false)}
 try{
 const formats=['video/mp4;codecs=avc1.42E01F','video/webm;codecs=vp8','video/webm;codecs=vp9','video/mp4'].filter(s=>MediaRecorder.isTypeSupported(s))
 const mime=(retry&&formats.find(s=>s.split(';')[0]!==formats[0].split(';')[0]))||formats[0]
 if(!mime)throw Error()
 const chunks=[];paint(0);stream=screenCanvas.captureStream(30)
 rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:6000000})
 rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
 rec.onstop=()=>{
 release()
 if(!chunks.length&&!retry){recordClip(true);return}
 if(!chunks.length){$('status').textContent='No video was saved. Try Chrome or save a still image.';return}
 const file=new Blob(chunks,{type:mime})
 clearRecording()
 $('watch').src=URL.createObjectURL(file);$('watch').hidden=false
 download(file,mime.includes('mp4')?'mp4':'webm')
 $('status').textContent='Play your last recording below. Check Downloads for the file.'}
 rec.onerror=()=>{rec.onstop=null;release();$('status').textContent='Try saving again or choose Save a still image.'}
 lock(true);start=Infinity
 $('status').textContent=retry?'Retrying in a compatible format…':'Preparing video…'
 timer=setTimeout(()=>{rec.onstart=null;rec.onstop=null;release();$('status').textContent='Recorder could not start. Try another browser.'},12000)
 rec.onstart=()=>{
 clearTimeout(timer)
 start=performance.now()
 paint(0)
 $('status').textContent='Recording a 4-second clip…'
 timer=setTimeout(()=>{if(rec.state==='recording')rec.stop()},4000)
 }
 rec.start()
 }catch{release();$('status').textContent='This browser can’t record the clip. Try Chrome or save a still image.'}
}
function animate(now){
 requestAnimationFrame(animate)
 if(now-last<(recording?15:40))return
 if(!paused)phase=(phase+Math.min(now-last,100)/4000)%1
 last=now
 if($('modal').open){if(!paused||recording)paint(recording?Math.max(0,Math.min(.9999,(now-start)/4000)):phase)}
 else if(!paused)for(const {canvas,item} of thumbs){
 const r=canvas.getBoundingClientRect()
 if(r.bottom>0&&r.top<innerHeight)draw(canvas,item,phase)
 }
}
sync();selectTab(0);requestAnimationFrame(animate)
function deepLink(item){return '#'+makeSkill(item).name}
function openLink(){
 if(location.hash==='#clips'){selectTab(0);$('tabs').scrollIntoView();return}
 if(location.hash==='#tools'){selectTab(2);$('tabs').scrollIntoView();return}
 const id=location.hash.slice(7)
 if(location.hash==='#skills'||(location.hash.startsWith('#skill-')&&skills.some(s=>s.name===id))){
 selectTab(1,location.hash==='#skills'?'':id)
 $('tabs').scrollIntoView()
 return
 }
 const item=recipes.find(r=>deepLink(r)===location.hash)
 if(item&&!$('modal').open)openEditor(item)
}
btn($('share'),'Copy example link',()=>copy(location.href.split('#')[0]+deepLink(chosen),true))
document.querySelectorAll('#help a[href^="#"]').forEach(a=>a.onclick=event=>{
 if(location.hash===a.hash){event.preventDefault();openLink()}
})
window.addEventListener('hashchange',openLink)
openLink()
