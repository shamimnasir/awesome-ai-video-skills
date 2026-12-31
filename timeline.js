'use strict'
;(()=>{
const $=id=>document.getElementById(id),total=mapClips.length
const el=(p,tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;p.append(e);return e}
const button=(p,text,fn,cls)=>{const b=el(p,'button',text,cls);b.type='button';b.onclick=fn;return b}
const anchor=(p,text,href,cls)=>{const a=el(p,'a',text,cls);a.href=href;return a}
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}
const store=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}}
const known=ids=>(Array.isArray(ids)?ids:[]).filter(id=>mapClips.some(c=>c.id===id))
const done=new Set(known(read('timeline-done-v1',[])))
const params=new URLSearchParams(location.search)
let kit=mapKits.find(k=>k.id===params.get('kit'))||null,open=null,timer
$('topic').value=read('timeline-topic-v1','')
const topic=()=>$('topic').value
const trackOf=c=>mapTracks.find(t=>t.id===c.track)

function toast(text){$('toast').textContent=text;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',2600)}
async function copy(text,message){
 try{await navigator.clipboard.writeText(text);toast(message)}
 catch{window.prompt('Copy the text below',text)}
}
function save(name,text){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/markdown'}));a.download=name;a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000);toast('Saved '+name)
}

// Timeline
const nodes=new Map()
for(let m=0;m<=90;m+=15){const s=el($('ticks'),'span',m?m+' min':'0');s.style.left=m/108*100+'%'}
for(const t of mapTracks){
 const lane=el($('lanes'),'div',null,'lane');lane.style.setProperty('--c',t.color)
 el(lane,'div',t.name).title=t.about
 const row=el(lane,'div',null,'clips')
 for(const c of t.clips){
  const b=button(row,null,()=>show(c),'clip');b.style.setProperty('--m',c.min)
  const face=el(b,'span');el(face,'b',c.title);el(face,'small',c.min+' min')
  b.onpointerenter=()=>window.goo?.tint(t.color);b.onpointerleave=()=>window.goo?.tint()
  nodes.set(c.id,b)
 }
}
for(const k of mapKits)button($('pick'),k.name,()=>{kit=kit===k?null:k;$('find').value='';render()}).dataset.kit=k.id

function render(){
 const q=$('find').value.toLowerCase().trim().split(/\s+/).filter(Boolean)
 const hit=c=>q.length?q.every(w=>[c.title,c.what,c.now,c.prompt,trackOf(c).name].join(' ').toLowerCase().includes(w)):!kit||kit.clips.includes(c.id)
 const hits=mapClips.filter(hit)
 $('lanes').classList.toggle('off',!!(q.length||kit))
 for(const c of mapClips){
  const b=nodes.get(c.id),step=kit&&!q.length?kit.clips.indexOf(c.id)+1:0
  b.classList.toggle('hit',hits.includes(c));b.classList.toggle('done',done.has(c.id))
  b.querySelector('i')?.remove();if(step)el(b.firstChild,'i',step)
  b.setAttribute('aria-label',(step?'Step '+step+', ':'')+c.title+', '+c.min+' minutes'+(done.has(c.id)?', done':''))
 }
 for(const b of document.querySelectorAll('[data-kit]'))b.setAttribute('aria-pressed',b.dataset.kit===kit?.id)
 $('status').textContent=q.length?(hits.length?hits.length+' clips match':'No clips match. Try voice, chart or hook.'):kit?kit.deliver+' '+kit.clips.length+' clips, about '+mapTime(kitMinutes(kit))+' of practice.':'All '+total+' clips. Pick a project above, or open any clip.'
 $('copykit').hidden=$('savekit').hidden=!kit||!!q.length
 $('elsewhere').hidden=!q.length;$('elsewhere').href='directory.html?q='+encodeURIComponent($('find').value.trim())+'#browse'
 $('count').textContent=done.size+' of '+total+' done'
 $('render').style.width=done.size/total*100+'%'
}
const copyKit=k=>copy(kitText(k,topic()),'Copied. Paste it into your AI chat.')
$('copykit').onclick=()=>copyKit(kit)
$('savekit').onclick=()=>save('ai-video-'+kit.id+'.md',kitText(kit,topic()))
$('find').oninput=render
$('topic').oninput=()=>store('timeline-topic-v1',topic())

// Lesson drawer
function show(c){
 open=c
 const p=$('inside'),t=trackOf(c),order=kit?.clips.includes(c.id)?kitClips(kit):mapClips,at=order.indexOf(c)
 p.replaceChildren();$('clip').style.setProperty('--c',t.color);$('clip').setAttribute('aria-label',c.title)
 const head=el(p,'div',null,'head');el(head,'span',order===mapClips?t.name+', '+c.min+' min':kit.name+', step '+(at+1)+' of '+order.length);button(head,'Close',()=>$('clip').close())
 el(p,'h2',c.title);el(p,'p',c.what)
 el(p,'h3','Do this now');el(p,'p',c.now)
 el(p,'h3','Prompt');el(p,'pre',clipPrompt(c,topic()))
 const row=el(p,'div',null,'row');button(row,'Copy prompt',()=>copy(clipPrompt(c,topic()),'Copied. Paste it into your AI chat.'),'go')
 const mark=button(row,'',()=>{done.has(c.id)?done.delete(c.id):done.add(c.id);store('timeline-done-v1',[...done]);label();render()})
 const label=()=>mark.textContent=done.has(c.id)?'Done. Undo?':'Mark as done';label()
 el(p,'h3','Done when');el(p,'p',c.done)
 el(p,'h3','Go further')
 const ul=el(p,'ul'),plan=recipes.find(r=>r.title===c.plan)
 anchor(el(ul,'li'),'Practice with the free "'+plan.display+'" clip','playground.html#'+skills.find(s=>s.recipe===plan).name)
 if(c.id==='hook')anchor(el(ul,'li'),'Browse 40 hook ideas','hooks.html')
 if(c.id==='paper'||c.id==='install')anchor(el(ul,'li'),'Watch a finished Paper Story video','directory.html#story')
 for(const s of c.skills){const li=el(ul,'li');anchor(li,s.split('/')[2],'directory.html#entry/'+s);li.append(' by '+s.split('/')[0]+'. Check costs and code first.')}
 const ends=el(p,'div',null,'ends')
 const prev=button(ends,'Previous',()=>show(order[at-1])),next=button(ends,order[at+1]?'Next: '+order[at+1].title:'Last clip',()=>show(order[at+1]))
 prev.disabled=!at;next.disabled=!order[at+1]
 history.replaceState(null,'',location.pathname+location.search+'#clip/'+c.id)
 if(!$('clip').open)$('clip').showModal();$('clip').scrollTop=0
}
$('clip').onclose=()=>{nodes.get(open.id).focus({preventScroll:true});history.replaceState(null,'',location.pathname+location.search)}
$('clip').onclick=e=>{if(e.target===$('clip'))$('clip').close()}

// Project kits
for(const k of mapKits){
 const li=el($('kitlist'),'li'),a=el(li,'div'),b=el(li,'div'),c=el(li,'div',null,'row')
 el(a,'h3',k.name);el(a,'p',k.deliver)
 const strip=el(b,'div',null,'strip');strip.setAttribute('aria-hidden','true')
 for(const x of kitClips(k)){const s=el(strip,'span');s.style.setProperty('--c',trackOf(x).color);s.style.setProperty('--m',x.min);s.title=x.title}
 el(b,'p',k.clips.length+' clips, '+mapTime(kitMinutes(k))+'. Bring: '+k.need[0].toLowerCase()+k.need.slice(1)+'.')
 button(c,'Copy full brief',()=>copyKit(k)).setAttribute('aria-label','Copy full brief for '+k.name)
 button(c,'See the clips',()=>{kit=k;$('find').value='';render();$('timeline').scrollIntoView()}).setAttribute('aria-label','See the clips for '+k.name)
}

// Take it with you
$('install').textContent=mapInstall
$('copyinstall').onclick=()=>copy(mapInstall,'Copied the install command.')
$('saveall').onclick=()=>save('ai-video-timeline.md',mapMarkdown(topic()))
$('share').onclick=()=>{
 const u=new URL(location.pathname,location.href);if(kit)u.searchParams.set('kit',kit.id);if(done.size)u.searchParams.set('done',[...done].join('.'))
 copy(u.href,done.size?'Copied a link with your '+done.size+' finished clips.':'Copied the link.')
}
const incoming=known((params.get('done')||'').split('.')).filter(id=>!done.has(id))
if(incoming.length){
 el($('offer'),'span','This link has '+incoming.length+' finished clips that are not on this device.')
 button($('offer'),'Add them',()=>{incoming.forEach(id=>done.add(id));store('timeline-done-v1',[...done]);$('offer').replaceChildren();render()},'go')
 button($('offer'),'No thanks',()=>$('offer').replaceChildren())
}

// On narrow screens the slime sits below the library links, so those stay on the first screen.
const narrow=matchMedia('(max-width:900px)'),hero=document.querySelector('.hero'),shelf=document.querySelector('.shelf')
const place=()=>narrow.matches?shelf.after($('goo')):hero.append($('goo'))
place();narrow.addEventListener('change',place)
function route(){const c=mapClips.find(c=>'#clip/'+c.id===location.hash);if(c)show(c)}
render();route();addEventListener('hashchange',route)
})()
