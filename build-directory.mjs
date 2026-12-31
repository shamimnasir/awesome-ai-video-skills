import fs from 'node:fs'
import vm from 'node:vm'
const {items}=vm.runInNewContext(fs.readFileSync('directory-data.js','utf8')+';skillIndex')
const out=['# Video skills by publisher','','[Interactive directory](https://shamimnasir.github.io/awesome-ai-video-skills/directory.html) · [Setup and ranking guide](START.md)','','The source links point to the indexed version. Check the current project before installing. Community listings are source references only.','']
for(const community of [false,true])for(const group of ['Remotion','HyperFrames','Other']){
 const rows=items.filter(x=>!!x.community===community&&x.group===group).sort((a,b)=>a.repo.localeCompare(b.repo)||a.name.localeCompare(b.name))
 out.push('## '+group+' · '+(community?'Community listings':'Curated guides')+' ('+rows.length+')','','| Skill | Publisher / project | Use or source |','|---|---|---|')
 for(const x of rows)out.push('| ['+x.name+'](https://shamimnasir.github.io/awesome-ai-video-skills/directory.html#entry/'+x.repo+'/'+x.name+') | '+x.repo+' | '+(x.desc||'')+' [Source](https://github.com/'+x.repo+'/blob/'+x.sha+'/'+x.path+') '+(x.demo?'[Demo]('+x.demo+')':'')+' |')
 out.push('')
}
fs.writeFileSync('DIRECTORY.md',out.join('\n'))
