import fs from 'node:fs'
import vm from 'node:vm'
import {execFileSync} from 'node:child_process'
const code=['catalog','briefs','playbooks','resources','pack'].map(n=>fs.readFileSync(n+'.js','utf8')).join('\n')
const pack=vm.runInNewContext(code+'\n;workflowZip(skills.filter(x=>x.body))',{TextEncoder,Blob})
fs.writeFileSync('video-skills.zip',Buffer.from(await pack.arrayBuffer()))
for(const [name,files] of Object.entries({'vfx-pack':['gold-dust.mp4','blue-flare.mp4','light-leak.mp4'],guides:['START.md','GUIDE.md','SETUP.md']})){
 fs.rmSync(name+'.zip',{force:true})
 execFileSync('zip',['-q','-X',name+'.zip','Quickstart.txt','LICENSE',...files])
}
