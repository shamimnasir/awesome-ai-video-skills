#!/usr/bin/env node
// Paper Story renderer. Needs Node 22+, ffmpeg and Chrome, Edge or Chromium. No npm install, no account, no network.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawn, spawnSync, execFileSync } from 'node:child_process'
import { prepare } from './story.mjs'
import { score } from './sound.mjs'
const here = path.dirname(fileURLToPath(import.meta.url)), FPS = 24
const args = process.argv.slice(2), stills = args.includes('--stills'), files = args.filter(a => !a.startsWith('--'))
const stop = m => { console.error(m); process.exit(1) }
if (!files[0]) stop('Usage: node render.mjs story.json [video.mp4]\n       node render.mjs story.json sheet.png --stills   (one picture per scene, takes seconds)')
if (+process.versions.node.split('.')[0] < 22) stop(`Node 22 or newer is needed. This is ${process.version}.`)
for (const x of ['ffmpeg', 'ffprobe']) if (spawnSync(x, ['-version']).error) stop(`${x} was not found. Install ffmpeg first: https://ffmpeg.org/download.html`)
const src = path.resolve(files[0]), dir = path.dirname(src), out = path.resolve(files[1] || src.replace(/\.json$/i, '') + (stills ? '.png' : '.mp4'))
if (out === src) stop('The output would replace your story file. Give it another name.')
function chrome() {
  const env = process.env, list = [env.CHROME_PATH, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Chromium.app/Contents/MacOS/Chromium', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    ...[env.PROGRAMFILES, env['PROGRAMFILES(X86)'], env.LOCALAPPDATA].filter(Boolean).flatMap(p => [p + '\\Google\\Chrome\\Application\\chrome.exe', p + '\\Microsoft\\Edge\\Application\\msedge.exe']), '/opt/pw-browsers/chromium']
  for (const p of (env.PATH || '').split(path.delimiter)) for (const n of ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'microsoft-edge']) list.push(path.join(p, n))
  return list.find(p => p && fs.existsSync(p) && fs.statSync(p).isFile()) || stop('Chrome was not found. Install Chrome, Edge or Chromium, or set CHROME_PATH to its program file.')
}
let story
try {
  story = prepare(JSON.parse(fs.readFileSync(src, 'utf8')), f => {
    const p = path.resolve(dir, f); if (!fs.existsSync(p)) throw Error(`Voice file not found: ${f}`)
    return +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p])
  })
} catch (e) { stop(e.message) }
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'paper-story-')), browsers = []
const cleanup = () => { for (const b of browsers) b.kill(); try { fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }) } catch {} }
// Chrome keeps writing to its profile until it has gone, so wait for it before deleting the folder.
const close = async () => { await Promise.all(browsers.map(b => b.exitCode !== null || b.signalCode ? 0 : new Promise(ok => { b.once('exit', ok); b.kill(); setTimeout(ok, 5000).unref() }))); cleanup() }
process.on('exit', cleanup); process.on('SIGINT', () => process.exit(130)); process.on('SIGTERM', () => process.exit(143))
const fonts = [['anek-bangla-bengali', 'U+0951-0952,U+0964-0965,U+0980-09FE,U+200C-200D,U+25CC'], ['anek-bangla-latin-ext', 'U+0100-02BA,U+1E00-1E9F,U+1EF2-1EFF'], ['anek-bangla-latin', 'U+0000-00FF,U+2000-200B,U+2010-206F,U+20AC']]
  .map(([n, range]) => [fs.readFileSync(path.join(here, 'fonts', n + '-700-normal.woff2')), range])
if (story.font) { const p = path.resolve(dir, story.font); if (!fs.existsSync(p)) stop(`Font not found: ${story.font}`); fonts.push([fs.readFileSync(p), 'U+0-10FFFF']) }
async function page(id) {
  const proc = spawn(chrome(), ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + path.join(tmp, 'chrome' + id), '--no-first-run', '--disable-gpu', '--hide-scrollbars', ...(process.getuid?.() === 0 ? ['--no-sandbox'] : []), 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] })
  browsers.push(proc)
  const base = await new Promise((ok, no) => { let s = ''; const timer = setTimeout(() => no(Error('Chrome did not start in 30 seconds.\n' + s.slice(-600))), 3e4); proc.stderr.on('data', d => { s += d; const m = s.match(/ws:\/\/([^/\s]+)\/devtools/); if (m) { clearTimeout(timer); ok(m[1]) } }); proc.on('error', no); proc.on('exit', () => no(Error('Chrome closed before it was ready.\n' + s.slice(-600)))) })
  const target = (await (await fetch(`http://${base}/json/list`)).json()).find(x => x.type === 'page')
  const ws = new WebSocket(target.webSocketDebuggerUrl), waiting = new Map(); let n = 0
  await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = () => no(Error('Could not talk to Chrome.')) })
  ws.onmessage = e => { const m = JSON.parse(e.data), w = waiting.get(m.id); if (w) { waiting.delete(m.id); w[0](m) } }
  ws.onclose = () => { for (const w of waiting.values()) w[1](Error('Chrome closed during the render.')) }
  const run = async expression => { const m = await new Promise((ok, no) => { waiting.set(++n, [ok, no]); ws.send(JSON.stringify({ id: n, method: 'Runtime.evaluate', params: { expression, awaitPromise: true, returnByValue: true } })) }); const x = m.result?.exceptionDetails || m.error; if (x) throw Error(x.exception?.description || x.message || x.text); return m.result.result.value }
  await run(fs.readFileSync(path.join(here, 'engine.js'), 'utf8') + ';globalThis.PAPER=PAPER;0')
  await run(`(async()=>{for(const [d,r] of ${JSON.stringify(fonts.map(([b, r]) => [b.toString('base64'), r]))}){const f=new FontFace('PaperStory','url(data:font/woff2;base64,'+d+')',{weight:'700',unicodeRange:r});document.fonts.add(await f.load())}
    const s=${JSON.stringify(story)};globalThis.cv=document.createElement('canvas');cv.width=s.width;cv.height=s.height;globalThis.cx=cv.getContext('2d',{alpha:false,willReadFrequently:true});PAPER.load(s);return 0})()`)
  return async t => Buffer.from(await run(`PAPER.frame(cx,${t});cv.toDataURL('image/jpeg',.93).slice(23)`), 'base64')
}
const ff = a => { const r = spawnSync('ffmpeg', ['-y', '-v', 'error', ...a], { encoding: 'utf8' }); if (r.status) throw Error('ffmpeg: ' + r.stderr) }
try {
  const total = Math.round(story.duration * FPS), jobs = stills ? story.scenes.map((s, i) => [i, s.start + s.duration * .55]) : Array.from({ length: total }, (_, i) => [i, i / FPS])
  const workers = Math.max(1, Math.min(stills ? 2 : 6, os.cpus().length, Math.ceil(jobs.length / 2))), size = Math.ceil(jobs.length / workers), began = Date.now(); let done = 0, shown = 0
  console.log(`${story.scenes.length} scenes, ${story.duration.toFixed(1)} seconds, ${story.width}x${story.height}`)
  await Promise.all(Array.from({ length: workers }, async (_, w) => {
    const draw = await page(w)
    for (const [i, t] of jobs.slice(w * size, (w + 1) * size)) { fs.writeFileSync(path.join(tmp, String(i).padStart(5, '0') + '.jpg'), await draw(t)); const p = Math.floor(++done / jobs.length * 10); if (p > shown) { shown = p; console.log(`${p * 10}% · ${Math.round((Date.now() - began) / 1000)} s`) } }
  }))
  fs.mkdirSync(path.dirname(out), { recursive: true })
  if (stills) { const cols = Math.min(4, jobs.length); ff(['-i', path.join(tmp, '%05d.jpg'), '-vf', `scale=${story.width > story.height ? 640 : 400}:-2,tile=${cols}x${Math.ceil(jobs.length / cols)}:padding=8`, '-frames:v', '1', out]) }
  else {
    fs.writeFileSync(path.join(tmp, 'score.wav'), score(story))
    const voices = story.scenes.filter(s => s.voice), input = voices.flatMap(s => ['-i', path.resolve(dir, s.voice)])
    const mix = voices.length ? voices.map((s, i) => `[${i + 2}:a]aresample=44100,aformat=channel_layouts=stereo,adelay=${Math.round((s.start + .2) * 1000)}:all=1[v${i}]`).join(';') + `;${voices.map((_, i) => `[v${i}]`).join('')}amix=inputs=${voices.length}:normalize=0,apad,asplit[va][vb];[1:a][vb]sidechaincompress=threshold=0.03:ratio=6:attack=80:release=500[m];[m][va]amix=inputs=2:normalize=0,` : '[1:a]'
    ff(['-framerate', String(FPS), '-i', path.join(tmp, '%05d.jpg'), '-i', path.join(tmp, 'score.wav'), ...input, '-filter_complex', mix + `loudnorm=I=-15:TP=-1.5:LRA=11,aresample=44100[a]`, '-map', '0:v', '-map', '[a]', '-t', String(total / FPS), '-c:v', 'libx264', '-crf', '21', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-color_range', 'tv', '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out])
  }
  console.log(`Saved ${out} in ${Math.round((Date.now() - began) / 1000)} s`)
  await close()
  process.exit(0)
} catch (e) { await close(); stop(e.message) }
