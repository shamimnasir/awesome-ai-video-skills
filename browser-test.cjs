const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||undefined})
 try{
 const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.setDefaultTimeout(9000)
 await page.goto(pathToFileURL(__dirname+'/index.html').href)
 assert.equal(await page.locator('.card').count(),108)
 await page.fill('#search','Bangla')
 assert.equal(await page.locator('.card').count(),1)
 await page.click('.fav')
 await page.click('.thumb')
 await page.selectOption('#ratio',{index:1})
 await page.fill('#label','আমার ভিডিও')
 assert.match(await page.innerText('#brief'),/আমার ভিডিও/)
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)
 for(const id of ['png','export']){
 const [dl]=await Promise.all([page.waitForEvent('download'),page.click('#'+id)])
 const path=await dl.path()
 const size=require('node:fs').statSync(path).size
 assert.ok(size>1000);console.log(dl.suggestedFilename(),size)
 if(id==='export'&&process.env.PROBE)console.log(require('node:child_process').execFileSync('ffprobe',['-v','error','-show_entries','stream=width,height,codec_name:format=duration',path]).toString())
 }
 await page.click('#promptBox summary')
 await page.click('#skill')
 assert.equal(await page.locator('.card').count(),1)
 await page.reload();await page.click('#saved')
 assert.equal(await page.locator('.card').count(),1)
 assert.deepEqual(errors,[]);console.log('Mobile gallery passed')
 }finally{await browser.close()}
})()
