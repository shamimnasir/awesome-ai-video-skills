// Draws media/timeline-poster.png and media/timeline-share.png from map.js. Needs Playwright with Chromium.
const {chromium}=require('playwright'),fs=require('node:fs'),vm=require('node:vm')
const {mapTracks,mapClips,mapKits,kitClips,kitMinutes,mapTime}=vm.runInNewContext(fs.readFileSync(__dirname+'/map.js','utf8')+';({mapTracks,mapClips,mapKits,kitClips,kitMinutes,mapTime})')
const font=fs.readFileSync(__dirname+'/media/anek-latin.woff2').toString('base64')
const color=c=>mapTracks.find(t=>t.id===c.track).color,num=c=>mapClips.indexOf(c)+1
const css=`@font-face{font-family:Anek;src:url(data:font/woff2;base64,${font});font-weight:100 800;font-stretch:75% 125%}
*{box-sizing:border-box;margin:0}body{background:#15171a;color:#f3f5f6;font:400 20px/1.25 Anek}
h1{font-weight:700;font-stretch:112%;letter-spacing:-.02em;line-height:1}
.lane{display:grid;border-top:1px solid #30353b}.lane>b{display:flex;align-items:center;font-weight:650;line-height:1.05}
.clips{display:flex}.clip{width:calc(var(--m)/106*100%);padding-right:4px;flex:none}.clip div{background:var(--c);color:#14161a;border-radius:6px;height:100%;overflow:hidden;display:flex;flex-direction:column;justify-content:center;line-height:1}
.clip b{font-weight:680;font-stretch:80%}`
const lanes=f=>mapTracks.map(t=>`<div class="lane" style="--c:${t.color}"><b>${t.name}</b><div class="clips">${t.clips.map(c=>`<div class="clip" style="--m:${c.min}"><div>${f(c)}</div></div>`).join('')}</div></div>`).join('')
const poster=`<style>${css}body{width:1600px;height:2000px;padding:56px 64px 0}
h1{font-size:92px;max-width:13ch}.sub{font-size:27px;color:#b9c0c8;max-width:640px;margin-bottom:6px}.top{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:34px}
.lane{grid-template-columns:178px 1fr;height:100px;padding:6px 0}.lane>b{font-size:23px;padding-right:14px}.clip div{padding:0 11px}.clip b{font-size:22px}.clip span{font-size:17px;margin-top:7px}
h2{font-size:38px;font-weight:700;margin:32px 0 12px}.kits{display:grid;grid-template-columns:1fr 1fr;gap:0 56px}.kit{border-top:1px solid #30353b;padding:13px 0 14px}.kit b{font-size:25px;font-weight:650}.kit p{color:#b9c0c8;font-size:19px;margin:3px 0 9px}
.n{display:flex;gap:4px}.n i{font:700 18px/30px Anek;height:30px;min-width:38px;text-align:center;border-radius:5px;color:#14161a}
.foot{position:absolute;top:1916px;left:64px;right:64px;border-top:5px solid #c1fb68;padding-top:16px;display:flex;justify-content:space-between;font-size:23px}</style>
<div class="top"><h1>The AI Video Timeline</h1><p class="sub">52 things worth learning to make videos with AI. Wider clips take longer to practice. Start anywhere, or follow a project below.</p></div>
${lanes(c=>`<b>${num(c)}. ${c.title}</b><span>${c.min} min</span>`)}
<h2>Pick a project and follow the numbers</h2><div class="kits">${mapKits.map(k=>`<div class="kit"><b>${k.name}</b><p>${k.deliver}</p><div class="n">${kitClips(k).map(c=>`<i style="background:${color(c)}">${num(c)}</i>`).join('')}</div></div>`).join('')}</div>
<div class="foot"><b>Free lessons and full prompts: shamimnasir.github.io/awesome-ai-video-skills</b><span>Nasir Uddin Shamim, @nusagain</span></div>`
const share=`<style>${css}body{width:1200px;height:630px;padding:44px 48px 0;overflow:hidden}h1{font-size:67px;max-width:17ch}p{font-size:27px;color:#b9c0c8;margin:14px 0 24px}
.lane{grid-template-columns:172px 1fr;height:42px;padding:3px 0}.lane>b{font-size:18px}.clip div{padding:0 7px}.clip b{font-size:15.5px;white-space:nowrap}</style>
<h1>The whole craft of AI video, on one timeline.</h1><p>52 lessons. 10 project kits. Every prompt in full. Free.</p>${lanes(c=>`<b>${c.title}</b>`)}`
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||undefined})
 for(const [name,html,width,height] of [['poster',poster,1600,2000],['share',share,1200,630]]){
  const page=await browser.newPage({viewport:{width,height}})
  await page.setContent('<!doctype html><meta charset="utf-8">'+html);await page.evaluate(()=>document.fonts.ready)
  await page.screenshot({path:__dirname+'/media/timeline-'+name+'.png'})
 }
 await browser.close()
})()
