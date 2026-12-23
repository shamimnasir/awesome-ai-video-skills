// Reads a story file, checks every field and fills in defaults. Errors say what to change.
import { createRequire } from 'node:module'
import { MUSIC } from './sound.mjs'
const E = createRequire(import.meta.url)('./engine.js')
export const SIZES = { '9:16': [1080, 1920], '16:9': [1920, 1080], '1:1': [1080, 1080] }
export function prepare(raw, voiceSeconds = () => 0) {
  const bad = [], pick = (v, list, d, at) => { if (v === undefined) return d; if (!list.includes(v)) bad.push(`${at}: "${v}" is not available. Use one of: ${list.join(', ')}`); return v }
  const num = (v, d, a, b, at) => { if (v === undefined) return d; if (typeof v !== 'number' || !(v >= a && v <= b)) bad.push(`${at}: use a number from ${a} to ${b}`); return v }
  const hex = (v, d, at) => { if (v === undefined) return d; if (!/^#[0-9a-f]{6}$/i.test(v)) bad.push(`${at}: use a colour such as #e4572e`); return v }
  const str = (v, at) => { if (v !== undefined && typeof v !== 'string') bad.push(`${at}: use text`); return v ?? '' }
  if (!Array.isArray(raw.scenes) || !raw.scenes.length) throw Error('Add at least one scene to "scenes".')
  const size = pick(raw.size, Object.keys(SIZES), '9:16', 'size'), [width, height] = SIZES[size] || [1080, 1920]
  const cast = Object.fromEntries(Object.entries(raw.cast || {}).map(([n, c]) => [n, {
    skin: hex(c.skin, '#a86b45', `cast.${n}.skin`), top: hex(c.top, '#e4572e', `cast.${n}.top`), bottom: hex(c.bottom, '#2f4858', `cast.${n}.bottom`), trim: hex(c.trim, '#ffd166', `cast.${n}.trim`),
    shoes: hex(c.shoes, '#3a2230', `cast.${n}.shoes`), haircolor: hex(c.haircolor, '#241722', `cast.${n}.haircolor`), beard: c.beard && hex(c.beard, null, `cast.${n}.beard`),
    hair: pick(c.hair, E.HAIR, 'short', `cast.${n}.hair`), wear: pick(c.wear, E.WEARS, 'shirt', `cast.${n}.wear`), size: num(c.size, 1, .4, 1.5, `cast.${n}.size`) }]))
  let start = 0
  const scenes = raw.scenes.map((s, i) => {
    const at = `scene ${i + 1}`, text = str(s.text, `${at} text`), voice = s.voice ? voiceSeconds(s.voice) : 0
    const len = [...text.matchAll(/\S+/g)].length, cjk = /^(zh|ja|th)/.test(raw.lang || '') ? [...text].length / 5 : 0
    const speak = voice || Math.max(1.6, Math.max(len / 2.5, cjk) + .4), duration = Math.round((s.seconds === undefined ? speak + (i === raw.scenes.length - 1 ? 1.7 : .7) : num(s.seconds, 4, 1, 20, `${at} seconds`)) * 24) / 24
    if (voice > duration) bad.push(`${at}: the voice lasts ${voice.toFixed(1)} s but "seconds" is ${duration}. Remove "seconds" to fit it automatically`)
    const actors = (s.actors || []).map((a, k) => {
      const w = `${at} actor ${k + 1}`; if (!cast[a.who]) bad.push(`${w}: "${a.who}" is not in "cast"`)
      const x = num(a.x, .5, -.4, 1.4, `${w} x`); if (a.in !== undefined && a.in !== 'boat') bad.push(`${w} in: the only choice is "boat"`)
      return { ...a, x, to: num(a.to, x, -.4, 1.4, `${w} to`), y: num(a.y, 0, -.4, .2, `${w} y`), pose: pick(a.pose, E.POSES, 'stand', `${w} pose`), mood: pick(a.mood, E.MOODS, 'calm', `${w} mood`), face: pick(a.face, ['left', 'right'], a.to < x ? 'left' : 'right', `${w} face`), holds: a.holds && pick(a.holds, E.PROPS, '', `${w} holds`) }
    })
    const props = (s.props || []).map((p, k) => { const w = `${at} prop ${k + 1}`, x = num(p.x, .5, -.4, 1.4, `${w} x`); if (!p.type) bad.push(`${w}: add a "type"`); return { ...p, type: pick(p.type, E.PROPS, 'star', `${w} type`), x, to: num(p.to, x, -.4, 1.4, `${w} to`), y: num(p.y, 0, -.6, .2, `${w} y`), size: num(p.size, 1, .2, 3, `${w} size`), motion: pick(p.motion, E.MOTIONS, 'still', `${w} motion`), color: hex(p.color, undefined, `${w} color`) } })
    const out = { text, voice: s.voice, speak: Math.min(speak, duration - .2), duration, start, actors, props, headline: str(s.headline ?? (i === 0 ? raw.title : i === raw.scenes.length - 1 ? raw.ending : ''), `${at} headline`),
      setting: pick(s.setting, E.SETTINGS, 'village', `${at} setting`), time: pick(s.time, Object.keys(E.TIMES), 'dusk', `${at} time`), weather: pick(s.weather, E.WEATHER, 'none', `${at} weather`), camera: pick(s.camera, E.CAMERAS, 'push', `${at} camera`),
      shot: pick(s.shot, ['wide', 'medium', 'close'], 'wide', `${at} shot`), focus: num(s.focus, actors[0] ? (actors[0].x + actors[0].to) / 2 : .5, 0, 1, `${at} focus`) }
    start += duration; return out
  })
  const music = pick(raw.music, MUSIC, 'tender', 'music')
  if (start > 180) bad.push(`The story runs ${Math.round(start)} seconds. Keep it under 180`)
  if (bad.length) throw Error('Fix these in the story file:\n- ' + bad.join('\n- '))
  return { lang: raw.lang || 'en', width, height, cast, scenes, music, effects: raw.effects, credit: str(raw.credit, 'credit'), font: raw.font, duration: start }
}
