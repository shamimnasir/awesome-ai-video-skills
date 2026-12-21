// Read repository metadata and tree names only. No remote skill is executed.
import fs from 'node:fs'
import vm from 'node:vm'
const {projects,items}=vm.runInNewContext(fs.readFileSync('directory-data.js','utf8')+';skillIndex')
const home='shamimnasir/awesome-ai-video-skills',branch='directory-metrics',file='weekly.json'
if(process.env.GITHUB_REPOSITORY!==home||process.env.GITHUB_REF!=='refs/heads/main'||!process.env.GH_TOKEN)throw Error('Run from the main repository workflow')
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
async function api(endpoint,method='GET',body){
 for(let attempt=0;attempt<3;attempt++){
 const res=await fetch('https://api.github.com/'+endpoint,{method,headers:{Authorization:'Bearer '+process.env.GH_TOKEN,Accept:'application/vnd.github+json'},body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(25000)})
 if(res.ok)return res.json()
 if(res.status===404)return null
 if(method==='GET'&&[429,502,503].includes(res.status)){await sleep(4000);continue}
 throw Error(endpoint+' '+res.status)
 }
 throw Error('Retry limit '+endpoint)
}
const base='repos/'+home+'/'
if(!await api(base+'git/ref/heads/'+branch))await api(base+'git/refs','POST',{ref:'refs/heads/'+branch,sha:process.env.GITHUB_SHA})
const old=await api(base+'contents/'+file+'?ref='+branch)
const prior=old?JSON.parse(Buffer.from(old.content,'base64')):{}
const date=new Date().toISOString().slice(0,10),stats={},queue=[],missing=[],failures=[]
const valid=s=>/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(s)
const seen=new Set(items.map(x=>x.repo.toLowerCase()+'/'+x.path))
const found=new Set()
async function inspect(repo,existing){
 if(!valid(repo))return
 try{
 const meta=await api('repos/'+repo)
 if(!meta){if(existing)failures.push(repo);return}
 if(existing){
 const hist=[...(prior.stats?.[repo]?.history||[]).filter(p=>p[0]!==date),[date,meta.stargazers_count]].slice(-9)
 stats[repo]={stars:meta.stargazers_count,forks:meta.forks_count,pushed:meta.pushed_at.slice(0,10),archived:meta.archived,history:hist}
 }
 if(meta.archived||meta.size>750000)return
 const tree=await api('repos/'+repo+'/git/trees/'+encodeURIComponent(meta.default_branch)+'?recursive=1')
 if(!tree||tree.truncated){failures.push(repo);return}
 const paths=new Set(tree.tree.filter(f=>f.type==='blob'&&/(^|\/)SKILL\.md$/.test(f.path)).map(f=>f.path))
 if(existing)for(const x of items.filter(x=>x.repo===repo))if(!paths.has(x.path))missing.push([repo,x.path])
 for(const path of paths){
 const key=repo.toLowerCase()+'/'+path
 if(seen.has(key)||found.has(key)||!/(remotion|hyperframes|video|cinema|motion|animate|animat[i e]|film|subtitle|caption|audio|footage|camera|blender|storyboard|voiceover|dubbing)/i.test(key)||/fixture|node_modules|\/test\//.test(key))continue
 found.add(key);queue.push([repo,path,meta.stargazers_count])
 }
 }catch(e){console.log(String(e));failures.push(repo)}
}
for(const repo of Object.keys(projects)){await inspect(repo,true);await sleep(160)}
if(Object.keys(stats).length<Object.keys(projects).length*.75)throw Error('Incomplete refresh. Previous snapshot retained.')
const candidates=new Set(Object.keys(projects).map(s=>s.toLowerCase()))
for(const topic of ['remotion skills','hyperframes skills','video editing skills','agent video animation']){
 try{
 const response=await api('search/repositories?sort=updated&per_page=12&q='+encodeURIComponent(topic+' stars:>4 fork:false archived:false'))
 for(const {full_name:r} of response.items)if(!candidates.has(r.toLowerCase())){candidates.add(r.toLowerCase());await inspect(r,false);await sleep(250)}
 }catch(e){failures.push(topic)}
}
const sample={date,stats,missing,failures,queue:queue.sort((a,b)=>b[2]-a[2]).slice(0,500)}
const content=Buffer.from(JSON.stringify(sample)).toString('base64')
const saved=await api(base+'contents/'+file,'PUT',{message:'Refresh video skill metadata '+date,content,branch,sha:old?.sha})
if(!saved)throw Error('Could not save report')
fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,'Checked '+Object.keys(stats).length+' repositories. '+queue.length+' candidates, '+missing.length+' missing paths, '+failures.length+' incomplete checks. [Review report](https://github.com/'+home+'/blob/'+branch+'/'+file+')')
