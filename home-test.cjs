const {chromium}=require('playwright'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url'),fs=require('node:fs')
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||undefined}),url=pathToFileURL(__dirname+'/index.html').href
 try{for(const width of [390,1440]){
  const page=await browser.newPage({viewport:{width,height:844},reducedMotion:'reduce'}),errors=[]
  page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(9000)
  await page.goto(url)
  assert.equal(await page.locator('.clip').count(),52);assert.equal(await page.locator('#copykit').isVisible(),false)
  await page.locator('#goo').scrollIntoViewIfNeeded();const box=await page.locator('#goo canvas').boundingBox(),mx=box.x+box.width/2,my=box.y+box.height/2,slime=()=>page.evaluate(()=>window.goo.state?.())
  await page.waitForFunction(()=>window.goo)
  if(await slime()){
   await page.mouse.move(mx,my);await page.mouse.down();await page.mouse.move(mx+110,my+20,{steps:4});await page.waitForFunction(()=>goo.state().tip.x>.6);await page.mouse.up()
   assert.equal((await slime()).colour,0,'a pull does not pop it');await page.mouse.move(mx,my);await page.mouse.down();await page.mouse.up();assert.equal((await slime()).colour,1,'a click pops it')
  }
  await page.fill('#topic','a $5 kite');await page.click('[data-kit=story]')
  assert.equal(await page.locator('.clip.hit').count(),9)
  const [file]=await Promise.all([page.waitForEvent('download'),page.click('#savekit')])
  const text=fs.readFileSync(await file.path(),'utf8');assert.ok(text.includes('a $5 kite')&&text.includes('Step 9:'))
  await page.locator('.clip.hit').first().click();assert.match(await page.innerText('#inside pre'),/a \$5 kite/)
  await page.click('text=Mark as done');await page.click('text=/^Next:/');assert.match(await page.innerText('#inside .head'),/step \d of 9/)
  await page.keyboard.press('Escape');assert.equal(await page.innerText('#count'),'1 of 52 done')
  await page.reload();assert.equal(await page.innerText('#count'),'1 of 52 done')
  await page.fill('#find','loudness');assert.ok(await page.locator('.clip.hit').count()>0)
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)
  await page.goto(url+'?kit=data&done=hook.nope#clip/mix');assert.equal(await page.innerText('#inside h2'),'Balance the mix')
  await page.keyboard.press('Escape');await page.click('text=Add them');assert.equal(await page.innerText('#count'),'2 of 52 done')
  await page.goto(url+'#entry/remotion-dev/skills/remotion-captions');await page.reload().catch(()=>{});await page.waitForURL(/directory\.html/);assert.ok(await page.locator('#detail').isVisible())
  for(const href of ['hooks.html','directory.html#browse','visuals.html','playground.html','directory.html#free']){await page.goto(url);assert.ok((await page.locator('.shelf a[href="'+href+'"]').boundingBox()).y<844,href+' is on the first screen')}
  await page.fill('.seek input','captions');await page.click('text=Search skills');await page.waitForURL(/directory\.html\?q=captions#browse/);assert.ok(await page.locator('#cards article').count()>5)
  await page.goto(url.replace('index.html','hooks.html'));assert.equal(await page.locator('#hookcards article').count(),40)
  await page.fill('#topic','home gardening');assert.match(await page.locator('#hookcards h3').first().innerText(),/home gardening/)
  assert.ok(await page.locator('#ideas li').count()>10);await page.click('text=/^YouTube outliers/');assert.match(await page.locator('#ideas a').first().getAttribute('href'),/youtube/)
  await page.click('#types >> text=Mistake');assert.equal(await page.locator('#hookcards article').count(),5)
  await page.fill('#views','1k\n1k\n1k\n1k\n9k');await page.click('text=Score my videos');assert.match(await page.locator('#scores li').first().innerText(),/9\.0x your usual/)
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)
  assert.deepEqual(errors,[]);await page.close();console.log('Timeline passed at '+width+'px')
 }
  // A browser that saved an older stylesheet must still get a working page.
  const old=await browser.newPage({viewport:{width:1440,height:844},deviceScaleFactor:2});await old.route(/timeline\.css/,r=>r.fulfill({contentType:'text/css',body:'body{margin:0}'}))
  await old.goto(url);await old.waitForTimeout(1200);assert.ok(await old.evaluate(()=>document.querySelector('#goo canvas').width<=1600&&document.getElementById('goo').hidden));assert.equal(await old.locator('.clip').count(),52);await old.close();console.log('Old stylesheet case passed')
 }finally{await browser.close()}
})()
