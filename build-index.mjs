import fs from 'node:fs'
import vm from 'node:vm'
const code=['catalog.js','briefs.js','playbooks.js','resources.js'].map(f=>fs.readFileSync(new URL(f,import.meta.url),'utf8')).join('\n')
const {recipes,skills}=vm.runInNewContext(code+'\n;({recipes,skills})')
const rows=['# Find a video workflow','','[Beginner guide](GUIDE.md) · [Open the gallery](https://shamimnasir.github.io/awesome-ai-video-skills/)','','Choose **Get skill** to read, copy or download one skill. **Preview** opens the four-second design. [Platform setup and credit rules](SETUP.md). Use the AI section in the editor for a longer project. The last column describes what to check in the full production.','']
const categories=[...new Set(recipes.map(r=>r.category))].sort()
rows.push(categories.map(c=>'['+c+'](#'+c.toLowerCase().replaceAll(' ','-')+')').join(' · '),'','[External skills](#external-skills)')
for(const category of categories){
 rows.push('','## '+category,'','| Skill | Actions | Bring | Check the final video |','| --- | --- | --- | --- |')
 for(const r of recipes.filter(x=>x.category===category)){
 const s=skills.find(x=>x.recipe===r)
 rows.push('| **'+r.title+'** | [Get skill](https://shamimnasir.github.io/awesome-ai-video-skills/#skill-'+s.name+') · [Preview](https://shamimnasir.github.io/awesome-ai-video-skills/#'+s.name+') | '+r.input+' | '+r.check+' |')
 }
}
rows.push('','## External skills','','The 32 additional entries below come from their own maintainers. Follow the source documentation and review permissions before installation.','')
for(const repo of new Set(skills.filter(x=>x.command).map(x=>x.repo))){
 rows.push('### ['+repo+'](https://github.com/'+repo+')','')
 for(const s of skills.filter(x=>x.repo===repo))rows.push('- **'+s.name+'** — '+s.description)
 rows.push('')
}
fs.writeFileSync(new URL('WORKFLOWS.md',import.meta.url),rows.join('\n'))
