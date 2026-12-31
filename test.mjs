import {createHash} from 'node:crypto'
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
const read=file=>fs.readFileSync(new URL(file,import.meta.url),'utf8')
const {recipes,tools,skills,draw,illustrations}=vm.runInNewContext(['catalog.js','briefs.js','playbooks.js','resources.js'].map(read).join('\n')+'\n'+read('motion.js')+'\n;({recipes,tools,skills,draw,illustrations})')
test('unique names and skill references',()=>{
 for(const items of [recipes,tools,skills])assert.equal(new Set(items.map(x=>x.name||x.title)).size,items.length)
 for(const row of recipes)assert.ok(skills.some(x=>x.name===row.skill))
 for(const items of [recipes,skills,tools])assert.ok(items.length>100)
 for(const row of skills)if(row.command)assert.match(row.command,/^npx skills add [\w-]+\/[\w-]+ --skill [\w-]+$/)
})
test('all scripts and referenced controls exist',()=>{
 const html=read('playground.html'),js=read('gallery.js')
 new vm.Script(js)
 for(const [,id] of js.matchAll(/\$\('([^']+)'\)/g))assert.ok(html.includes('id="'+id+'"'),id)
 for(const [,file] of html.matchAll(/script src="([^"]+)"/g))assert.ok(read(file.split('?')[0]))
})
test('draw commands use finite coordinates across all formats',()=>{
 for(const recipe of recipes)for(const [width,height] of [[1280,720],[720,1280],[1080,1080]]){
 let depth=0,labels=0
 const ctx=new Proxy({},{get:(_,key)=>(...args)=>{
 for(const x of args)if(typeof x==='number')assert.ok(Number.isFinite(x))
 if(key==='save')depth++
 if(key==='restore')depth--
 if(key==='fillText')labels++
 if(key==='arc')assert.ok(args[2]>=0)
 }})
 for(const t of [0,.25,.49,.75,.999])draw({width,height,getContext:()=>ctx},recipe,t)
 assert.equal(depth,0);assert.ok(labels>=5)
 }
})
test('every README example opens a known template and local documents exist',()=>{
 for(const file of ['README.md','GUIDE.md','CONTRIBUTING.md','AUDIT.md']){
 const contents=read(file)
 for(const [,hash] of contents.matchAll(/#(video-[a-z-]+)/g))
  assert.ok(skills.some(s=>s.body&&s.name===hash),hash)
 for(const [,path] of contents.matchAll(/\]\(([A-Z]+\.md|LICENSE|cover\.svg)(?:#[^)]*)?\)/g))assert.ok(read(path))
 }
})
test('each project maps to one reusable workflow and each tool has a category',()=>{
 assert.equal(recipes.length,108)
 assert.equal(tools.length,116)
 assert.equal(skills.filter(x=>x.command).length,32)
 for(const r of recipes){
 const matches=skills.filter(x=>x.recipe===r)
 assert.equal(matches.length,1)
 assert.ok(matches[0].body.includes(r.direction))
 }
 assert.ok(tools.every(t=>t.category))
})
test('quick starts provide a complete set of labels in each language',()=>{
 const source=read('start.js')
 new vm.Script(source)
 const starts=vm.runInNewContext(source.split('for(const [code')[0]+';starts')
 assert.equal(Object.keys(starts).length,12)
 for(const values of Object.values(starts)){
 assert.equal(values.length,7)
 assert.ok(values.every(v=>v.trim().length))
 }
})
test('the GitHub index includes all 108 briefs and each one has an acceptance check',()=>{
 const index=read('WORKFLOWS.md')
 assert.equal(new Set(recipes.map(x=>x.check)).size,108)
 for(const s of skills.filter(x=>x.body)){
 assert.ok(index.includes('#'+s.name+')'))
 assert.equal(s.recipe.beats.length,3)
 assert.ok(s.body.includes(s.recipe.check))
 assert.ok(s.body.includes(s.recipe.input))
 }
})
test('browser ZIP contains the exact workflow text and no external code',async()=>{
 const zip=vm.runInNewContext(read('pack.js')+';workflowZip',{Blob,TextEncoder})
 const local=skills.filter(s=>s.body)
 const data=Buffer.from(await zip(local).arrayBuffer())
 assert.equal(data.readUInt32LE(data.length-22),0x06054b50)
 assert.equal(data.readUInt16LE(data.length-12),108)
 let pos=0
 for(const s of local){
 assert.equal(data.readUInt32LE(pos),0x04034b50)
 const size=data.readUInt32LE(pos+18),length=data.readUInt16LE(pos+26)
 pos+=30
 assert.equal(data.toString('utf8',pos,pos+length),s.name+'/SKILL.md')
 pos+=length
 assert.equal(data.toString('utf8',pos,pos+size),s.body+'\n')
 pos+=size
 }
 assert.equal(pos,data.readUInt32LE(data.length-6))
})
test('one-skill links and individual archives match every original workflow',async()=>{
 const zip=vm.runInNewContext(read('pack.js')+';workflowZip',{Blob,TextEncoder})
 const index=read('WORKFLOWS.md')
 for(const s of skills.filter(x=>x.body)){
 assert.ok(index.includes('#skill-'+s.name+')'))
 const b=Buffer.from(await zip([s]).arrayBuffer())
 assert.equal(b.readUInt16LE(b.length-12),1)
 assert.equal(b.toString('utf8',30,30+b.readUInt16LE(26)),s.name+'/SKILL.md')
 }
})
test('creator plans use the same title online and in the download',()=>{
 for(const s of skills.filter(x=>x.body)){
 assert.ok(s.body.includes('# '+s.recipe.display+'\n'))
 assert.ok(s.body.includes(s.recipe.input))
 assert.ok(!/undefined|grapheme clusters|acceptance check|implementation helper/i.test(s.body))
 }
})
test('sponsor and project links are present in both places',()=>{
 for(const file of ['README.md','playground.html']){
 const txt=read(file)
 for(const url of ['zellahq.com','procreators.io','nerdsx.com','printxpdf.com','posora.com','aiinbangla.com'])assert.ok(txt.includes('https://'+url+'/'))
 assert.ok(txt.includes('SPONSOR.md'))
 }
 assert.ok(read('SPONSOR.md').includes('https://x.com/nusagain'))
})
test('every plan and tool has a distinct moving thumbnail',()=>{
 for(const items of [skills,tools]){
 const frames=new Set()
 for(const item of items){
 const scene=item.recipe||illustrations.get(item.name)
 assert.ok(scene,item.name)
 function render(t){
 const ops=[]
 const ctx=new Proxy({},{get:(_,key)=>(...args)=>{
 for(const arg of args)if(typeof arg==='number')assert.ok(Number.isFinite(arg),item.name)
 ops.push([key,...args])
 },set:(_,key,value)=>{ops.push([key,value]);return true}})
 draw({width:480,height:270,getContext:()=>ctx},scene,t)
 return JSON.stringify(ops)
 }
 const first=render(.125)
 assert.ok(first!==render(.68),item.name)
 frames.add(first)
 }
 assert.equal(frames.size,items.length)
 }
})

test('directory entries use distinct source paths and pinned versions',()=>{
 const {items,projects}=vm.runInNewContext(read('directory-data.js')+';skillIndex')
 for(const key of ['path','name'])assert.equal(new Set(items.map(x=>x.repo+'/'+x[key])).size,items.length)
 const index=read('DIRECTORY.md')
 for(const x of items){
 assert.match(x.path,/^(?:[\w.-]+\/)*SKILL\.md$/)
 assert.match(x.name,/^[a-z0-9-]+$/)
 assert.match(x.sha,/^[a-f0-9]{40}$/)
 assert.ok(projects[x.repo]&&index.includes('blob/'+x.sha+'/'+x.path))
 if(!x.community)assert.ok(x.desc)
 }
 for(const [,key] of read('README.md').matchAll(/#entry\/([\w./-]+)/g))assert.ok(items.some(x=>x.repo+'/'+x.name===key),key)
 new vm.Script(read('directory.js'))
})

test('directory can filter, save, export a bundle and open a skill offline',()=>{
 class Element{
 constructor(){this.children=[];this.value=''}
 append(e){this.children.push(e)}
 replaceChildren(){this.children=[]}
 setAttribute(k,v){this[k]=v}
 getContext(){return new Proxy({},{get:()=>()=>{}})}
 scrollIntoView(){}
 showModal(){this.open=true}
 click(){this.onclick?.({currentTarget:this})}
 }
 const nodes=Object.fromEntries([...read('directory.html').matchAll(/ id="([^"]+)"/g)].map(m=>[m[1],new Element()]))
 nodes.order.value='inst'
 const document={getElementById:id=>nodes[id],createElement:()=>new Element(),querySelector:()=>new Element()}
 const window={document,requestAnimationFrame(){},matchMedia:()=>({matches:true}),addEventListener(){},location:{href:'file:///index.html',hash:'',protocol:'file:'},Blob,URL,URLSearchParams,setTimeout:fn=>fn()}
 vm.runInNewContext(['motion.js','directory-data.js','directory.js'].map(read).join('\n;'),window)
 assert.equal(nodes.result.textContent,'499 results')
 nodes.modes.children[1].click();assert.equal(nodes.result.textContent,'58 results')
 nodes.query.value='remotion-captions';nodes.query.oninput();assert.equal(nodes.cards.children.length,1)
 const card=nodes.cards.children[0]
 card.children[1].children[1].click();nodes.saved.click();assert.equal(nodes.cards.children.length,1)
 nodes.bundle.click()
 card.children[7].children[0].click();assert.ok(nodes.detail.open)
 nodes.reset.click();nodes.order.value='growth';nodes.order.oninput();assert.equal(nodes.result.textContent,'0 results')
})
test('visual gallery counts each source and primary preview once',()=>{
 const rows=vm.runInNewContext(read('visual-data.js')+';visuals')
 const total=rows.length+vm.runInNewContext(read('directory-data.js')+';skillIndex.items.length')
 for(const page of ['README.md','index.html','directory.html'])assert.ok(read(page).includes(total.toLocaleString('en-US')))
 for(const key of [r=>r[3],r=>r[4]||r[5][0]])assert.equal(new Set(rows.map(key)).size,rows.length)
 for(const [publisher,title,category,url,poster,videos] of rows){
  assert.ok(publisher&&title&&category&&url&&(poster||videos.length))
  for(const link of [url,poster,...videos].filter(Boolean))assert.equal(new URL(link).protocol,'https:')
 }
 assert.equal((read('visuals.html').match(/<li>/g)||[]).length,20)
})
test('free kit links resolve and the published skill pack matches all original plans',async()=>{
 const html=read('directory.html')
 for(const name of ['video-skills.zip','guides.zip','vfx-pack.zip','gold-dust.mp4','blue-flare.mp4','light-leak.mp4']){
  assert.ok(html.includes('download href="'+name+'"'))
  assert.ok(fs.statSync(new URL(name,import.meta.url)).size>5000)
 }
 const zip=vm.runInNewContext(read('pack.js')+';workflowZip',{Blob,TextEncoder})
 assert.deepEqual(fs.readFileSync(new URL('video-skills.zip',import.meta.url)),Buffer.from(await zip(skills.filter(x=>x.body)).arrayBuffer()))
})
test('every skill can be installed from the skills folder',()=>{
 const names=fs.readdirSync(new URL('skills/',import.meta.url))
 assert.deepEqual(names.sort(),[...skills.filter(x=>x.body).map(x=>x.name),'paper-story','video-director'].sort())
 for(const s of skills.filter(x=>x.body))assert.equal(read('skills/'+s.name+'/SKILL.md'),s.body+'\n',s.name+' is out of date. Run node build-freebies.mjs')
 for(const name of names){
 const [,head]=read('skills/'+name+'/SKILL.md').match(/^---\n([\s\S]+?)\n---\n/)
 assert.match(head,new RegExp('^name: '+name+'$','m'))
 assert.match(head,/^description: ".{20,1000}"$/m)
 }
 for(const plugin of JSON.parse(read('.claude-plugin/marketplace.json')).plugins)for(const path of plugin.skills)assert.ok(read(path+'/SKILL.md'))
})
test('Paper Story samples are valid, documented and explain mistakes',async()=>{
 const {prepare}=await import('./skills/paper-story/story.mjs')
 const {createRequire}=await import('node:module')
 const engine=createRequire(import.meta.url)('./skills/paper-story/engine.js')
 for(const lang of ['en','bn']){
 const story=prepare(JSON.parse(read('skills/paper-story/stories/lantern.'+lang+'.json')))
 assert.ok(story.duration>15&&story.duration<60)
 assert.equal(story.scenes.at(-1).start+story.scenes.at(-1).duration,story.duration)
 }
 const doc=read('skills/paper-story/SKILL.md')
 for(const list of ['SETTINGS','POSES','MOODS','HAIR','WEARS','PROPS','MOTIONS','WEATHER','CAMERAS'])for(const word of engine[list])assert.match(doc,new RegExp('\\b'+word+'\\b'),word)
 assert.throws(()=>prepare({scenes:[{setting:'moon'}]}),/scene 1 setting.*village/)
 assert.throws(()=>prepare({scenes:[{actors:[{who:'x'}]}]}),/not in "cast"/)
 assert.throws(()=>prepare({}),/at least one scene/)
 assert.equal(prepare({scenes:[{text:'Hi',voice:'a.mp3'}]},()=>5).scenes[0].speak,5)
})
test('shared links have a picture',()=>{
 for(const page of ['index.html','directory.html','visuals.html','playground.html','hooks.html'])for(const key of ['og:title','og:description','og:image','twitter:card','twitter:image'])assert.ok(read(page).includes('"'+key+'"'),page+' '+key)
 const png=fs.readFileSync(new URL('media/share.png',import.meta.url))
 assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[1200,630])
})
const map=vm.runInNewContext(['catalog.js','briefs.js','playbooks.js','resources.js','map.js'].map(read).join('\n')+';({mapTracks,mapClips,mapKits,kitText,kitMinutes,mapMarkdown})')
test('timeline lessons are complete and point to real plans and skills',()=>{
 const {items}=vm.runInNewContext(read('directory-data.js')+';skillIndex'),ids=map.mapClips.map(c=>c.id)
 assert.equal(ids.length,52);assert.equal(new Set(ids).size,52)
 for(const c of map.mapClips){
  assert.ok(c.title&&c.what&&c.now&&c.done&&c.min>0,c.id);assert.ok(c.prompt.includes('{topic}')&&c.prompt.length>250,c.id)
  assert.ok(recipes.some(r=>r.title===c.plan),c.plan)
  for(const s of c.skills)assert.ok(items.some(x=>!x.community&&x.repo+'/'+x.name===s),s)
 }
 assert.equal(map.mapKits.length,10)
 for(const k of map.mapKits){
  assert.equal(new Set(k.clips).size,k.clips.length);for(const id of k.clips)assert.ok(ids.includes(id),id)
  const text=map.kitText(k,'tea $& cups');assert.ok(text.includes('tea $& cups')&&!text.includes('{topic}')&&text.includes('Step '+k.clips.length+':'))
 }
 assert.ok(map.mapClips.every(c=>map.mapTracks.some(t=>t.id===c.track)))
})
test('MAP.md and the video-director skill match map.js',()=>{
 assert.equal(read('MAP.md'),map.mapMarkdown(),'Run node build-map.mjs')
 const all=read('skills/video-director/SKILL.md')
 for(const t of map.mapTracks){const file=read('skills/video-director/references/'+t.id+'.md');for(const c of t.clips){assert.ok(file.includes(c.prompt.replaceAll('{topic}','[YOUR TOPIC]')),c.id);assert.ok(all.includes('`'+c.id+'`'))}}
})
test('homepage loads its scripts and forwards old directory links',()=>{
 const html=read('index.html')
 for(const [,file] of html.matchAll(/script src="([^"]+)"/g))new vm.Script(read(file.split('?')[0]))
 for(const [,id] of read('timeline.js').matchAll(/\$\('([^']+)'\)/g))assert.ok(html.includes('id="'+id+'"')||id==='inside',id)
 const code=html.match(/<script>([\s\S]+?)<\/script>/)[1]
 for(const [hash,page] of [['#entry/remotion-dev/skills/remotion-captions','directory.html'],['#browse','directory.html'],['#free','directory.html'],['#video-quiz-reveal','playground.html'],['#clip/hook',null],['#kits',null]]){
  let went=null;vm.runInNewContext(code,{location:{hash,search:'',replace:u=>went=u}});assert.equal(went,page&&page+hash,hash)
 }
})
test('homepage points to skills and searches that exist',()=>{
 const html=read('index.html'),{items}=vm.runInNewContext(read('directory-data.js')+';skillIndex')
 for(const [,key] of html.matchAll(/directory\.html#entry\/([^"]+)"/g))assert.ok(items.some(x=>x.repo+'/'+x.name===key),key)
 for(const [,q] of html.matchAll(/directory\.html\?q=([^#"]+)#browse/g)){const w=decodeURIComponent(q);assert.ok(items.filter(x=>w.split(' ').every(v=>(x.name+' '+x.desc).toLowerCase().replaceAll('-',' ').includes(v))).length>2,w)}
 assert.ok(html.includes(items.length+' skills'))
})
test('hooks are complete and outlier scores use the median',()=>{
 const box={};vm.runInNewContext(read('hooks.js')+';Object.assign(box,{hooks,parseViews,median,fillHook})',{box})
 assert.equal(box.hooks.length,40);assert.ok(box.hooks.every(h=>h.say.includes('{t}')||h.id==='result2'),'every spoken line takes the topic')
 assert.ok(box.hooks.every(h=>h.say&&h.text&&h.shot));assert.equal(new Set(box.hooks.map(h=>h.say)).size,40)
 assert.deepEqual([...box.parseViews('1,200\n3.4k 1,20,000; 900,1100, 2M nonsense')],[1200,3400,120000,900,1100,2000000])
 assert.equal(box.median([5,1,9,3]),4);assert.equal(box.median([]),0);assert.equal(box.fillHook('Try {t}.','$& tea'),'Try $& tea.')
 const html=read('hooks.html');for(const [,id] of read('hooks.js').matchAll(/\$\('([^']+)'\)/g))assert.ok(html.includes('id="'+id+'"'),id)
})
test('every inspiration entry links to its source and has our note',()=>{
 const box={};vm.runInNewContext(read('inspiration.js')+';box.all=inspiration',{box})
 const rows=box.all.flatMap(g=>g[2]);assert.ok(rows.length>30);assert.equal(new Set(rows.map(x=>x.url)).size,rows.length)
 for(const x of rows){assert.ok(x.title&&x.idea,x.url);for(const u of [x.url,x.via])assert.match(u,/^https:\/\/(www\.)?(tiktok\.com|instagram\.com|youtube\.com|viralhooks\.org|ytoutlier\.com)\//)}
})
test('the slime only starts on pages that have it and has a fallback',()=>{
 const js=read('goo.js'),html=read('index.html')
 assert.match(html,/id="goo"[^>]*aria-hidden="true"/);assert.ok(html.indexOf('map.js')<html.indexOf('goo.js'))
 assert.match(js,/prefers-reduced-motion/);assert.match(js,/classList\.add\('flat'\)/);assert.match(read('timeline.css'),/\.goo\.flat:after/)
})
test('page files carry a version so browsers never mix old and new',()=>{
 for(const page of ['index.html','hooks.html'])for(const file of ['timeline.css','map.js','timeline.js','goo.js','hooks.js','inspiration.js']){
  const m=read(page).match(new RegExp('"'+file.replace('.','\\.')+'(?:\\?v=(\\w+))?"'));if(!m)continue
  assert.equal(m[1],createHash('sha256').update(read(file)).digest('hex').slice(0,8),page+': update the ?v= for '+file)
 }
})
test('source descriptions are read from quoted, folded and missing headers',async()=>{
 const {parse,collect}=await import('./describe.mjs')
 assert.equal(parse('---\nname: a\ndescription: "Cut: a clip"\n---\n# Hi').said,'Cut: a clip')
 assert.deepEqual(parse('---\r\ndescription: >-\r\n  One line\r\n  and more\r\nname: b\r\n---\r\nBody  text'),{said:'One line and more',body:'Body text'})
 assert.deepEqual(parse('# No header'),{said:'',body:'# No header'})
 const asked=[],rows=[{repo:'a/b',name:'x',path:'s k/SKILL.md',sha:'1'},{repo:'a/b',name:'gone',path:'SKILL.md',sha:'1'},{repo:'a/b',name:'known',desc:'Yes'}]
 const out=await collect(rows,async p=>{asked.push(p);return p.includes('s%20k')?{content:Buffer.from('---\ndescription: ok\n---\n').toString('base64')}:null},()=>{})
 assert.equal(out.entries['a/b/x'].said,'ok');assert.deepEqual(out.failures,['a/b/gone']);assert.equal(asked.length,2)
})
