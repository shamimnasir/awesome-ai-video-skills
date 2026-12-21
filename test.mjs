import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
const read=file=>fs.readFileSync(new URL(file,import.meta.url),'utf8')
const {recipes,tools,skills,draw}=vm.runInNewContext(['catalog.js','briefs.js','resources.js'].map(read).join('\n')+'\n'+read('motion.js')+'\n;({recipes,tools,skills,draw})')
test('unique names and skill references',()=>{
 for(const items of [recipes,tools,skills])assert.equal(new Set(items.map(x=>x.name||x.title)).size,items.length)
 for(const row of recipes)assert.ok(skills.some(x=>x.name===row.skill))
 for(const items of [recipes,skills,tools])assert.ok(items.length>100)
 for(const row of skills)if(row.command)assert.match(row.command,/^npx skills add [\w-]+\/[\w-]+ --skill [\w-]+$/)
})
test('all scripts and referenced controls exist',()=>{
 const html=read('index.html'),js=read('gallery.js')
 new vm.Script(js)
 for(const [,id] of js.matchAll(/\$\('([^']+)'\)/g))assert.ok(html.includes('id="'+id+'"'),id)
 for(const [,file] of html.matchAll(/script src="([^"]+)"/g))assert.ok(read(file))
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
