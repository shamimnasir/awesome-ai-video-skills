// Collects the publisher's own words for listings that have no description yet.
// Reads one public SKILL.md per listing at its pinned commit. Never runs anything it reads.
// Output is raw source text for a person to review and rewrite. The website does not load it.
import fs from 'node:fs'
import vm from 'node:vm'
import {pathToFileURL} from 'node:url'
const home='shamimnasir/awesome-ai-video-skills',branch='directory-metrics',file='descriptions.json'
export function parse(text){
 const m=text.replace(/^\uFEFF/,'').replaceAll('\r\n','\n').match(/^---\n([\s\S]*?)\n---[ \t]*(?:\n|$)([\s\S]*)$/)
 const head=m?m[1].split('\n'):[],body=m?m[2]:text,at=head.findIndex(l=>/^description:/.test(l))
 let said=''
 if(at>=0){
  const first=head[at].slice(12).trim(),rest=[]
  for(const l of head.slice(at+1)){if(l.trim()&&!/^\s/.test(l))break;rest.push(l.trim())}
  said=[/^[|>][+-]?\d?$/.test(first)?'':first,...rest].join(' ').trim().replace(/^(["'])([\s\S]*)\1$/,'$2')
 }
 return {said:said.replace(/\s+/g,' ').slice(0,900),body:body.trim().replace(/\s+/g,' ').slice(0,900)}
}
export async function collect(items,get,pause=()=>new Promise(r=>setTimeout(r,120))){
 const entries={},failures=[]
 for(const x of items.filter(x=>!x.desc)){
  const key=x.repo+'/'+x.name
  try{
   const res=await get('repos/'+x.repo+'/contents/'+x.path.split('/').map(encodeURIComponent).join('/')+'?ref='+x.sha)
   if(res?.content)entries[key]=parse(Buffer.from(res.content,'base64').toString('utf8'));else failures.push(key)
  }catch(e){console.log(key,String(e));failures.push(key)}
  await pause()
 }
 return {entries,failures}
}
if(import.meta.url===pathToFileURL(process.argv[1]||'').href){
 if(process.env.GITHUB_REPOSITORY!==home||process.env.GITHUB_REF!=='refs/heads/main'||!process.env.GH_TOKEN)throw Error('Run from the main repository workflow')
 const api=async(path,method='GET',body)=>{
  const res=await fetch('https://api.github.com/'+path,{method,headers:{Authorization:'Bearer '+process.env.GH_TOKEN,Accept:'application/vnd.github+json'},body:body&&JSON.stringify(body),signal:AbortSignal.timeout(25000)})
  if(res.status===404)return null
  if(!res.ok)throw Error(path+' '+res.status)
  return res.json()
 }
 const {items}=vm.runInNewContext(fs.readFileSync('directory-data.js','utf8')+';skillIndex')
 const out={date:new Date().toISOString().slice(0,10),...await collect(items,api)},count=Object.keys(out.entries).length
 if(!count&&out.failures.length)throw Error('Nothing could be read')
 const url='repos/'+home+'/contents/'+file,old=await api(url+'?ref='+branch)
 if(!await api(url,'PUT',{message:'Collect source descriptions '+out.date,content:Buffer.from(JSON.stringify(out,null,1)).toString('base64'),branch,sha:old?.sha}))throw Error('Could not save '+file)
 fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,'Read '+count+' skill files. '+out.failures.length+' could not be read.')
}
