import fs from 'node:fs'
import vm from 'node:vm'
const code=['catalog.js','briefs.js','playbooks.js','resources.js'].map(f=>fs.readFileSync(new URL(f,import.meta.url),'utf8')).join('\n')
const {recipes,skills}=vm.runInNewContext(code+'\n;({recipes,skills})')
const rows=['# What would you like to make?','','[Beginner guide](GUIDE.md) · [Open the gallery](https://shamimnasir.github.io/awesome-ai-video-skills/playground.html)','','Pick an idea below. **Get the plan** opens a message you can paste into your AI chat. **Try the clip** opens a silent four-second sample you can edit for free. The last column is a reminder for your full edit. [How to use a plan and check costs](SETUP.md).','']
const categories=[...new Set(recipes.map(r=>r.category))].sort()
rows.push(categories.map(c=>'['+c+'](#'+c.toLowerCase().replaceAll(' ','-')+')').join(' · '),'','[32 optional extras](#optional-extras)')
for(const category of categories){
 rows.push('','## '+category,'','| Idea | Choose one | What you need | Before you post |','| --- | --- | --- | --- |')
 for(const r of recipes.filter(x=>x.category===category)){
 const s=skills.find(x=>x.recipe===r)
 rows.push('| **'+r.display+'** | [Get the plan](https://shamimnasir.github.io/awesome-ai-video-skills/#skill-'+s.name+') · [Try the clip](https://shamimnasir.github.io/awesome-ai-video-skills/#'+s.name+') | '+r.input+' | '+r.check+' |')
 }
}
rows.push('','## Optional extras','','Other teams make these 32 tools for AI assistants. They may need extra setup or a paid account. Select the team name to learn more. You can skip these if you only want a clip or a shot list.','')
for(const repo of new Set(skills.filter(x=>x.command).map(x=>x.repo))){
 rows.push('### ['+repo+'](https://github.com/'+repo+')','')
 for(const s of skills.filter(x=>x.repo===repo))rows.push('- **'+s.description+'** ('+s.name+')')
 rows.push('')
}
fs.writeFileSync(new URL('WORKFLOWS.md',import.meta.url),rows.join('\n'))
