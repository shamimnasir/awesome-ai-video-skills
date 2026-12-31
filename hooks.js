'use strict'
// Original hook starters. {t} is replaced with the visitor's topic.
// Each row: spoken first line | text on screen | first shot
const hookTypes=[
 ['question','Question','Ask what the viewer already wonders about.',[
  'Why does {t} look so easy when someone else does it?|Why is this so hard?|Your own first try, shown honestly',
  'What would you change first about {t}?|What would you fix?|Close view of the problem, with no talking for one beat',
  'Have you ever wondered what happens before {t} is ready?|Before it is ready|Hands starting the very first step',
  'Is {t} worth your time?|Worth it?|The finished result beside a clock',
  'Which part of {t} do people get wrong?|Spot the mistake|Two versions side by side']],
 ['mistake','Mistake','Name an error your viewer wants to avoid.',[
  'I made this mistake with {t}, so you do not have to.|My mistake|The failed result, held close to the camera',
  'Stop before you start {t}. Check this first.|Check this first|A hand entering the frame to stop the action',
  'If your {t} is not working, look here.|Not working?|A finger pointing at the exact spot',
  'This small habit can spoil {t}.|One small habit|The habit, repeated twice quickly',
  'I thought I understood {t}. I was wrong.|I was wrong|Your face first, then cut to the evidence']],
 ['result','Result first','Show the ending, then explain how you got there.',[
  'Here is the finished {t}. Now watch how it was made.|The result first|The best final shot, held for two seconds',
  'This is {t} before. This is after.|Before / After|One hard cut between the two, same framing',
  'This took several tries. This is the one that worked.|The one that worked|A quick stack of failed tries, then the good one',
  'Watch the last step of {t} before the first one.|Start at the end|The final action happening in real time',
  'You can get this far with {t} in one sitting.|One sitting|The result on the table where you made it']],
 ['list','List','Promise a small, clear number of things.',[
  'Three things I check before {t}.|3 checks|Three objects placed one by one',
  'Three ways to start {t}, from easy to hard.|Easy to hard|A finger counting beside each example',
  'Two tools for {t}, and when I use each.|2 tools|Both tools lifted into frame',
  'The first five minutes of {t}, step by step.|First 5 minutes|A timer starting, then your hands',
  'One thing to keep and one thing to skip in {t}.|Keep / Skip|One item moved closer, one pushed away']],
 ['versus','Comparison','Put two choices next to each other.',[
  'Cheap way or careful way: which {t} wins?|Which wins?|Split screen with both starting together',
  'I tried {t} two ways. Look closely.|Way A or way B|Matching close views, labelled A and B',
  'What a beginner does with {t}, and what changes with practice.|First try / later|Old attempt, then new attempt',
  'By hand or with AI: how should you do {t}?|Hand or AI?|A notebook on one side, a screen on the other',
  'Same {t}, one setting changed.|One change|The setting being switched, then the result']],
 ['myth','Challenge a belief','Question something people repeat. Only if you can back it up.',[
  'You may not need what you think you need for {t}.|Do you need it?|Removing an item from the table',
  'The common advice about {t} did not work for me.|Not for me|Crossing out a written tip',
  'More is not always better with {t}.|Less, this time|A crowded version cut to a simple one',
  'Let us test one popular tip about {t}.|Testing the tip|The tip written on paper beside your setup',
  'The slow way of {t} taught me something.|Go slow once|A calm close shot with natural sound']],
 ['story','Story','Drop the viewer into the middle of something that happened.',[
  'Ten minutes before the deadline, my {t} fell apart.|10 minutes left|The broken result and a visible clock',
  'Someone asked me about {t} and I had no good answer.|I could not answer|The message or question on screen, with names hidden',
  'The first time I tried {t}, this happened.|First time|Old footage or a photo from that day',
  'I almost gave up on {t}. Then I changed one step.|One step changed|Closing the laptop, then opening it again',
  'This is the {t} I did not plan to show anyone.|Not planned|Reaching for a file and opening it']],
 ['direct','Speak to someone','Say exactly who this is for.',[
  'If you are new to {t}, start here.|New? Start here|Looking straight at the camera, close',
  'This is for anyone who keeps putting off {t}.|Still waiting?|An untouched tool gathering attention',
  'If you only have a phone, you can still try {t}.|Just a phone|The phone placed on a simple stand',
  'Small team? Here is how to handle {t}.|Small team|Your real desk, wide shot',
  'Save this for the next time you do {t}.|Save for later|The full checklist in one frame']]
]
const hooks=hookTypes.flatMap(([type,,,rows])=>rows.map((r,i)=>{const [say,text,shot]=r.split('|');return {id:type+i,type,say,text,shot}}))
const fillHook=(s,topic)=>s.replaceAll('{t}',()=>topic.trim()||'[your topic]')
const hookText=(h,topic)=>'Say: '+fillHook(h.say,topic)+'\nText on screen: '+h.text+'\nFirst shot: '+h.shot
const hookPrompt=topic=>'Write 10 opening hooks for a short video about '+(topic.trim()||'[your topic]')+'. For each one give the spoken first line (under 12 words), the text on screen (under 5 words) and the first shot. Use different angles: a question, a mistake, the result first, a list, a comparison and a story. Do not invent numbers, results, quotes or experiences. Ask me what actually happened before you write a story hook. Then pick the two you would test first and say why.'

// Outlier score: a video's views divided by the median views of your recent videos.
function parseViews(input){
 const out=[]
 for(let token of String(input).split(/[\s;]+/)){
  token=token.replace(/,+$/,'');if(!token)continue
  const grouped=/^\d{1,3}(,\d{3})+$/.test(token)||/^\d{1,2}(,\d{2})+,\d{3}$/.test(token)
  for(const part of grouped?[token.replaceAll(',','')]:token.split(',')){
   const m=/^(\d+(?:\.\d+)?)([kmb])?$/i.exec(part)
   if(m)out.push(Math.round(m[1]*({k:1e3,m:1e6,b:1e9}[(m[2]||'').toLowerCase()]||1)))
  }
 }
 return out
}
function median(list){
 const s=[...list].sort((a,b)=>a-b),n=s.length
 return n?(s[(n-1)>>1]+s[n>>1])/2:0
}

if(typeof document!=='undefined'&&document.getElementById('hookcards'))(()=>{
 const $=id=>document.getElementById(id)
 const el=(p,tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;p.append(e);return e}
 let type='',timer
 const read=()=>{try{return localStorage.getItem('timeline-topic-v1')}catch{return ''}}
 try{$('topic').value=JSON.parse(read()||'""')}catch{}
 const topic=()=>$('topic').value
 function toast(t){$('toast').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',2600)}
 async function copy(text,message){try{await navigator.clipboard.writeText(text);toast(message)}catch{window.prompt('Copy the text below',text)}}
 const shown=()=>hooks.filter(h=>!type||h.type===type)
 function render(){
  $('hookcards').replaceChildren()
  for(const h of shown()){
   const card=el($('hookcards'),'article'),name=hookTypes.find(t=>t[0]===h.type)[1]
   el(card,'small',name);el(card,'h3',fillHook(h.say,topic()))
   const d=el(card,'dl');el(d,'dt','On screen');el(d,'dd',h.text);el(d,'dt','First shot');el(d,'dd',h.shot)
   const b=el(card,'button','Copy hook');b.type='button';b.onclick=()=>copy(hookText(h,topic()),'Copied the hook.')
  }
  $('about').textContent=type?hookTypes.find(t=>t[0]===type)[2]:'All '+hooks.length+' hooks. Pick a type to narrow them.'
  for(const b of $('types').children)b.setAttribute('aria-pressed',b.dataset.type===type)
 }
 for(const [id,name] of [['','All'],...hookTypes]){const b=el($('types'),'button',name);b.type='button';b.dataset.type=id;b.onclick=()=>{type=id;render()}}
 $('topic').oninput=()=>{try{localStorage.setItem('timeline-topic-v1',JSON.stringify(topic()))}catch{}render()}
 $('askai').onclick=()=>copy(hookPrompt(topic()),'Copied. Paste it into your AI chat.')
 $('savehooks').onclick=()=>{
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([shown().map((h,i)=>'## Hook '+(i+1)+'\n\n'+hookText(h,topic()).replaceAll('\n','\n\n')).join('\n\n')+'\n'],{type:'text/markdown'}));a.download='video-hooks.md';a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);toast('Saved video-hooks.md')
 }
 $('score').onsubmit=e=>{
  e.preventDefault();const views=parseViews($('views').value),mid=median(views);$('scores').replaceChildren()
  if(views.length<5||!mid){$('usual').textContent='Add the views of at least 5 recent videos.';return}
  $('usual').textContent='Your usual views (median of '+views.length+' videos): '+Math.round(mid).toLocaleString('en-US')+'.'
  const rows=views.map((v,i)=>({v,i,x:v/mid})).sort((a,b)=>b.x-a.x)
  for(const r of rows.slice(0,10))el($('scores'),'li','Video '+(r.i+1)+': '+r.v.toLocaleString('en-US')+' views, '+r.x.toFixed(1)+'x your usual'+(r.x>=3?'. Study this one.':''),r.x>=3?'best':null)
 }
 let group=inspiration[0][0]
 function examples(){
  $('ideas').replaceChildren()
  for(const x of inspiration.find(g=>g[0]===group)[2]){
   const li=el($('ideas'),'li'),link=(p,text,href)=>{const a=el(p,'a',text);a.href=href;a.rel='noopener nofollow';a.target='_blank';return a}
   el(li,'small',[x.by,x.stat].filter(Boolean).join(' · '));link(li,x.title,x.url)
   if(x.on)el(li,'small','On screen: '+x.on)
   el(li,'p','Idea: '+x.idea)
   if(x.via!==x.url)link(el(li,'small','Found via '),new URL(x.via).hostname,x.via)
  }
  for(const b of $('groups').children)b.setAttribute('aria-pressed',b.dataset.group===group)
 }
 for(const [id,name,list] of inspiration){const b=el($('groups'),'button',name+' ('+list.length+')');b.type='button';b.dataset.group=id;b.onclick=()=>{group=id;examples()}}
 $('collected').textContent='Collected '+inspirationDate+'.'
 render();examples()
 if(location.hash)$(location.hash.slice(1))?.scrollIntoView()
})()
