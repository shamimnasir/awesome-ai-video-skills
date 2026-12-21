import fs from 'node:fs'
import vm from 'node:vm'
import path from 'node:path'
const code=['catalog.js','briefs.js','playbooks.js','resources.js'].map(f=>fs.readFileSync(new URL(f,import.meta.url),'utf8')).join('\n')
const {skills,recipes,tools}=vm.runInNewContext(code+'\n;({skills,recipes,tools})')
const dir=process.argv[2]||'video-skills'
fs.mkdirSync(dir)
for(const {body,name} of skills.filter(x=>x.body)){
 if(!/^video-[a-z0-9-]+$/.test(name))throw Error(name)
 fs.mkdirSync(path.join(dir,name))
 fs.writeFileSync(path.join(dir,name,'SKILL.md'),body+'\n',{flag:'wx'})
}
fs.writeFileSync(path.join(dir,'catalog.json'),JSON.stringify({recipes,skills,tools},null,2))
console.log('Exported '+recipes.length+' original workflows and the JSON index to '+dir)
