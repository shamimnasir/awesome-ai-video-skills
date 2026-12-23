// Original score and sound effects, synthesized from numbers. Nothing is sampled, so there is nothing to license.
const RATE = 44100
const SCORES = {
  tender: { bpm: 72, chords: [[45, 57, 60, 64], [41, 53, 57, 60], [48, 55, 60, 64], [43, 55, 59, 62]], scale: [69, 72, 74, 76, 79, 81] },
  bright: { bpm: 96, chords: [[48, 55, 60, 64], [43, 55, 59, 62], [45, 57, 60, 64], [41, 53, 57, 60]], scale: [72, 74, 76, 79, 81, 84] },
  tense:  { bpm: 84, chords: [[38, 50, 53, 57], [38, 50, 55, 58], [34, 50, 53, 58], [33, 49, 52, 57]], scale: [62, 65, 67, 69, 70, 74] }
}
export const MUSIC = [...Object.keys(SCORES), 'none']
const hz = n => 440 * 2 ** ((n - 69) / 12)
export function score(story) {
  const n = Math.ceil(story.duration * RATE), L = new Float32Array(n), R = new Float32Array(n)
  let seed = 9; const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
  const add = (at, len, pan, f) => { const a = Math.max(0, Math.floor(at * RATE)), b = Math.min(n, a + Math.floor(len * RATE)); for (let i = a; i < b; i++) { const v = f((i - a) / RATE); L[i] += v * (1 - pan); R[i] += v * pan } }
  const m = SCORES[story.music]
  if (m) {
    const beat = 60 / m.bpm, bar = beat * 4; let deg = 2
    for (let b = 0; b * bar < story.duration; b++) {
      const chord = m.chords[b % 4], len = bar + 1.2
      chord.forEach((note, k) => { const f = hz(note), p = .3 + k * .13; add(b * bar, len, p, t => Math.min(1, t / .9) * Math.min(1, (len - t) / 1.2) * .042 * (Math.sin(6.283 * f * t) + .55 * Math.sin(6.283 * f * 1.004 * t) + .22 * Math.sin(12.566 * f * t))) })
      for (let k = 0; k < 8; k++) {
        if (rand() < (b ? .3 : .45)) continue
        deg = Math.min(5, Math.max(0, deg + Math.floor(rand() * 5) - 2)); const f = hz(m.scale[deg]), v = .09 + rand() * .05, at = (b * 4 + k / 2) * beat + rand() * .012
        for (const [d, g] of [[0, 1], [.375, .34], [.75, .14]]) add(at + d * beat * 2, 1.5, d ? .72 : .4, t => g * v * Math.exp(-4.2 * t) * Math.min(1, t * 400) * (Math.sin(6.283 * f * t) + .32 * Math.sin(6.283 * f * 3.01 * t) * Math.exp(-9 * t)))
      }
    }
  }
  if (story.effects !== false) for (const s of story.scenes) {
    if (s.start) { let lp = 0; add(s.start - .32, .64, .5, t => { const e = Math.sin(Math.PI * t / .64) ** 2; lp += (rand() * 2 - 1 - lp) * (.05 + .22 * e); return lp * e * .5 }) }
    const wet = s.setting === 'sea' || s.setting === 'river', rain = s.weather === 'rain'
    if (wet || rain) { let lp = 0, l2 = 0; add(s.start, s.duration, .5, t => { const w = rand() * 2 - 1, e = Math.min(1, t * 3, (s.duration - t) * 3); lp += (w - lp) * (rain ? .32 : .045); l2 += (lp - l2) * .02; return e * (rain ? (lp - l2) * .085 : lp * (.16 + .1 * Math.sin(t * 1.7))) }) }
    if (rain) { let lp = 0; add(s.start + .25, 2.4, .5, t => { lp += (rand() * 2 - 1 - lp) * .012; return lp * 2.2 * Math.min(1, t * 9) * Math.exp(-1.7 * t) }) }
    if (s.headline) [76, 81, 84].forEach((x, k) => add(s.start + .12 + k * .09, 1.8, .4 + k * .1, t => .07 * Math.exp(-3 * t) * Math.sin(6.283 * hz(x) * t)))
  }
  const out = Buffer.alloc(44 + n * 4), fade = 1.1 * RATE
  out.write('RIFF', 0); out.writeUInt32LE(36 + n * 4, 4); out.write('WAVEfmt ', 8); out.writeUInt32LE(16, 16); out.writeUInt16LE(1, 20); out.writeUInt16LE(2, 22); out.writeUInt32LE(RATE, 24); out.writeUInt32LE(RATE * 4, 28); out.writeUInt16LE(4, 32); out.writeUInt16LE(16, 34); out.write('data', 36); out.writeUInt32LE(n * 4, 40)
  for (let i = 0; i < n; i++) { const g = Math.min(1, (n - i) / fade); out.writeInt16LE(Math.round(32000 * Math.tanh(L[i] * g * 1.3)), 44 + i * 4); out.writeInt16LE(Math.round(32000 * Math.tanh(R[i] * g * 1.3)), 46 + i * 4) }
  return out
}
