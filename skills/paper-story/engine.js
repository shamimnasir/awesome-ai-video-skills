// Paper Story engine. Pure canvas: frame(ctx, story, t) always draws the same picture for the same t.
// Runs in Chrome through render.mjs. No imports, no network.
const PAPER = (() => {
const TAU = Math.PI * 2
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
const lerp = (a, b, t) => a + (b - a) * t
const ease = t => { t = clamp(t); return t * t * (3 - 2 * t) }
const rng = seed => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
const TIMES = {
  dawn:  { sky: ['#4a5a94', '#8573a8', '#cf8bab', '#f5b09c', '#fde0a9'], land: ['#8a7aa5', '#5f6291', '#3f4a78', '#1f2748'], disc: '#fff3cf', water: ['#b18fb0', '#8a7eae', '#646ba0', '#465289'], lit: '#ffd98a' },
  day:   { sky: ['#4fa9cd', '#79c4d6', '#a5dadb', '#cfe9d9', '#f7f2cd'], land: ['#96c48d', '#5d9f74', '#3b7c63', '#173f3a'], disc: '#fff7d6', water: ['#8fd0cf', '#5fb4c0', '#3b95ab', '#287890'], lit: '#fff0b0' },
  dusk:  { sky: ['#2b2350', '#5b3266', '#a3446a', '#e8705f', '#f9b36b'], land: ['#8a3f66', '#5f2f5b', '#402449', '#1d1230'], disc: '#ffe7b0', water: ['#c2596a', '#943f68', '#683360', '#452852'], lit: '#ffcf70' },
  night: { sky: ['#0b1533', '#122149', '#1b3160', '#28457a', '#3f6799'], land: ['#264673', '#1b3358', '#132542', '#080f20'], disc: '#f3efd9', water: ['#2f5482', '#23426d', '#193257', '#112443'], lit: '#ffc861' },
  storm: { sky: ['#151b27', '#1e2938', '#2b394b', '#3d4d5f', '#566878'], land: ['#374755', '#293743', '#1c2731', '#0c1218'], disc: '#a9b6bd', water: ['#465a69', '#364957', '#283845', '#1b2833'], lit: '#ffc861' }
}
const SETTINGS = ['village', 'river', 'sea', 'city', 'forest', 'room', 'hills']
const POSES = ['stand', 'walk', 'talk', 'wave', 'point', 'hold', 'sit', 'row', 'cheer', 'think']
const MOODS = ['calm', 'happy', 'sad', 'surprised', 'worried', 'angry']
const HAIR = ['short', 'long', 'bun', 'braids', 'cap', 'scarf', 'bald', 'curly']
const WEARS = ['shirt', 'dress', 'long']
const PROPS = ['lantern', 'paperboat', 'boat', 'tree', 'kite', 'book', 'phone', 'letter', 'coin', 'heart', 'flower', 'bird', 'star', 'lamp', 'clock', 'box', 'table', 'umbrella']
const MOTIONS = ['still', 'float', 'rise', 'drop', 'spin', 'swing', 'fly']
const WEATHER = ['none', 'rain', 'snow', 'stars', 'fireflies', 'petals', 'fog']
const CAMERAS = ['still', 'push', 'pull', 'left', 'right']

let W, H, U, P, story, cache = {}, grain
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return c }
// One cut sheet of paper: soft drop shadow, flat fill, lit top edge.
function sheet(c, fill, draw, depth = 1, edge = true) {
  c.save()
  c.shadowColor = 'rgba(0,0,0,.42)'; c.shadowBlur = 26 * U * depth; c.shadowOffsetY = 9 * U * depth
  c.fillStyle = fill; c.beginPath(); draw(c); c.fill()
  if (edge) { c.shadowColor = 'transparent'; c.strokeStyle = 'rgba(255,255,255,.13)'; c.lineWidth = 2.2 * U * Math.max(.6, depth); c.stroke() }
  c.restore()
}
const blob = (c, x, y, r, r2 = r, a = 0) => { c.moveTo(x + r * Math.cos(a), y + r * Math.sin(a)); c.ellipse(x, y, r, r2, a, 0, TAU) }
function ridge(c, w, y, amp, seed, step = 60) {
  const r = rng(seed), a = r() * 9, b = r() * 9
  c.moveTo(-40 * U, H + 60 * U)
  for (let x = -40 * U; x <= w + 40 * U; x += step * U) c.lineTo(x, y - amp * U * (.6 * Math.sin(x / (260 * U) + a) + .4 * Math.sin(x / (113 * U) + b)))
  c.lineTo(w + 40 * U, H + 60 * U); c.closePath()
}
function hut(c, x, y, s, col, lit) {
  sheet(c, col, c => c.rect(x - 70 * s, y - 95 * s, 140 * s, 110 * s), .5)
  sheet(c, lit, c => c.roundRect(x - 22 * s, y - 62 * s, 44 * s, 40 * s, 6 * s), .15)
  c.fillStyle = col; c.fillRect(x - 2.5 * s, y - 62 * s, 5 * s, 40 * s)
  sheet(c, col, c => { c.moveTo(x - 108 * s, y - 82 * s); c.quadraticCurveTo(x, y - 215 * s, x + 108 * s, y - 82 * s); c.quadraticCurveTo(x, y - 108 * s, x - 108 * s, y - 82 * s) }, .7)
}
function palm(c, x, y, s, col, lean = .2) {
  const tx = x + 260 * s * lean, ty = y - 330 * s
  sheet(c, col, c => { c.moveTo(x - 13 * s, y + 20 * s); c.quadraticCurveTo(x, y - 180 * s, tx - 6 * s, ty); c.lineTo(tx + 8 * s, ty); c.quadraticCurveTo(x + 26 * s, y - 170 * s, x + 17 * s, y + 20 * s); c.closePath() }, .5)
  for (const a of [-2.9, -2.3, -1.6, -.9, -.25, .25, 2.9]) sheet(c, col, c => {
    const ex = tx + Math.cos(a) * 165 * s, ey = ty + Math.sin(a) * 90 * s + 45 * s, mx = tx + Math.cos(a) * 90 * s, my = ty + Math.sin(a) * 95 * s - 35 * s
    c.moveTo(tx, ty); c.quadraticCurveTo(mx, my - 14 * s, ex, ey); c.quadraticCurveTo(mx, my + 34 * s, tx, ty)
  }, .35)
}
function tree(c, x, y, s, col, col2 = col) {
  sheet(c, col2, c => { c.moveTo(x - 20 * s, y + 20 * s); c.quadraticCurveTo(x - 8 * s, y - 100 * s, x - 10 * s, y - 210 * s); c.lineTo(x + 12 * s, y - 210 * s); c.quadraticCurveTo(x + 8 * s, y - 100 * s, x + 24 * s, y + 20 * s); c.closePath() }, .5)
  for (const [dx, dy, r] of [[-62, -235, 72], [62, -240, 76], [0, -305, 90], [-6, -225, 66]]) sheet(c, col, c => blob(c, x + dx * s, y + dy * s, r * s, r * .9 * s), .6)
}
// Concentric cut rings around the sun or moon.
function sky(c, w, h, time, cx, cy, disc = true) {
  const r = rng(7)
  c.fillStyle = P.sky[0]; c.fillRect(0, 0, w, h)
  const R = Math.hypot(w, h) * .62
  for (let i = 1; i < 5; i++) sheet(c, P.sky[i], c => {
    const rad = R * Math.pow(1 - i / 5.4, 1.15), o = r() * 9, n = 9 + i
    for (let k = 0; k <= 120; k++) { const a = k / 120 * TAU, q = rad * (1 + .035 * Math.sin(a * n + o) + .02 * Math.sin(a * 5 + o * 2)); c[k ? 'lineTo' : 'moveTo'](cx + q * Math.cos(a), cy + q * Math.sin(a)) }
    c.closePath()
  }, 1.3)
  if (disc) sheet(c, P.disc, c => blob(c, cx, cy, 92 * U), 1.4)
}
// Each layer: {c: canvas, z: parallax, sway: water movement}. Actors sit between the "back" and "front" lists.
function build(i) {
  if (cache.i === i) return cache
  const s = story.scenes[i], w = W * 1.36, seed = 31 * i + 11, r = rng(seed), G = ground(), tall = H > W, back = [], front = []
  P = TIMES[s.time]
  const layer = (z, draw, sway = 0) => { const c = canvas(w, H * 1.08), x = c.getContext('2d'); draw(x); return { c, z, sway } }
  const cx = w * [.62, .4, .55, .36][i % 4], cy = H * (tall ? .37 : .34), L = P.land
  const spread = (n, f) => { for (let k = 0; k < n; k++) f(w * (k + .2 + r() * .6) / n, r(), k) }
  if (s.setting === 'room') {
    back.push(layer(.45, c => {
      sky(c, w, H * 1.08, s.time, w * .55, H * (tall ? .33 : .3))
      const x = w * .5 - (tall ? 270 : 330) * U, y = H * (tall ? .2 : .1), ww = (tall ? 540 : 660) * U, hh = H * (tall ? .27 : .42)
      sheet(c, L[1], c => { c.rect(-50, -50, w + 100, H * 1.2); c.roundRect(x + ww, y, -ww, hh, 20 * U) }, 1.6)
      sheet(c, L[2], c => { c.roundRect(x - 26 * U, y - 26 * U, ww + 52 * U, hh + 52 * U, 26 * U); c.roundRect(x + ww, y, -ww, hh, 12 * U) }, .8)
      sheet(c, L[2], c => c.rect(x + ww / 2 - 8 * U, y, 16 * U, hh), .5); sheet(c, L[2], c => c.rect(x, y + hh / 2 - 8 * U, ww, 16 * U), .5)
      for (const [sx, sy, n] of [[w * .17, H * .44, 5], [w * .83, H * .38, 6]]) {
        for (let k = 0; k < n; k++) sheet(c, [P.sky[2], P.sky[3], P.sky[4], L[0]][k % 4], c => c.rect(sx - 85 * U + k * 27 * U, sy - (70 + r() * 45) * U, 23 * U, 130 * U), .3)
        sheet(c, L[2], c => c.roundRect(sx - 115 * U, sy, 230 * U, 20 * U, 6 * U), .7)
      }
    }), layer(.75, c => { sheet(c, L[2], c => c.rect(-50, G - 75 * U, w + 100, H), 1); sheet(c, P.sky[2], c => blob(c, w / 2, G + 8 * U, 390 * U, 48 * U), .3); sheet(c, P.sky[3], c => blob(c, w / 2, G + 8 * U, 310 * U, 32 * U), .1) }))
    front.push(layer(1.15, c => sheet(c, L[3], c => ridge(c, w, G + 125 * U, 8, seed + 9), 1.5)))
    return cache = { i, back, front, w }
  }
  back.push(layer(.12, c => sky(c, w, H * 1.08, s.time, cx, cy)))
  back.push(layer(.25, c => { for (let k = 0; k < 4; k++) { const x = w * (.12 + .27 * k + r() * .08), y = H * (.12 + r() * .16), q = (.7 + r() * .6) * U; c.globalAlpha = .82; sheet(c, P.sky[s.time === 'night' ? 3 : s.time === 'storm' ? 1 : 3], c => { for (const [a, b, e] of [[-90, 8, 44], [-35, -16, 62], [35, -8, 54], [92, 10, 40]]) blob(c, x + a * q, y + b * q, e * q, e * .72 * q) }, .8, false) } }))
  if (s.setting === 'sea' || s.setting === 'river') {
    back.push(layer(.32, c => { sheet(c, L[0], c => ridge(c, w, G - 205 * U, 55, seed), 1); if (s.setting === 'river') { spread(4, (x, q) => hut(c, x, G - 215 * U, (.5 + q * .2) * U, L[1], P.lit)); spread(4, (x, q) => palm(c, x + 70 * U, G - 200 * U, (.45 + q * .2) * U, L[1], q - .4)) } }))
    for (let k = 0; k < 4; k++) {
      const l = layer(.45 + k * .14, c => sheet(c, P.water[k], c => {
        const y = G - (165 - k * 58) * U, d = (105 + k * 26) * U
        c.moveTo(-60 * U, H * 1.1); c.lineTo(-60 * U, y)
        for (let x = -60 * U; x < w + 60 * U; x += d) c.quadraticCurveTo(x + d / 2, y - (30 + k * 7) * U, x + d, y)
        c.lineTo(w + 200 * U, H * 1.1); c.closePath()
      }, 1), (k % 2 ? 1 : -1) * (16 + k * 6))
      ;(k < 3 ? back : front).push(l)
    }
    front.push(layer(1.2, c => { sheet(c, L[3], c => ridge(c, w, G + 130 * U, 14, seed + 3), 1.4); if (s.setting === 'river') spread(26, (x, q) => sheet(c, L[3], c => { const y = G + 145 * U, h = (70 + q * 130) * U, b = (q - .5) * 60 * U; c.moveTo(x - 7 * U, y); c.quadraticCurveTo(x, y - h * .6, x + b, y - h); c.quadraticCurveTo(x + 14 * U, y - h * .5, x + 9 * U, y); c.closePath() }, .4)) }))
    return cache = { i, back, front, w }
  }
  if (s.setting === 'city') for (let k = 0; k < 3; k++) back.push(layer(.32 + k * .2, c => {
    let x = -30 * U
    while (x < w) {
      const bw = (90 + r() * 110) * U, bh = (tall ? 620 : 420) * U * (1 - k * .24) * (.55 + r() * .5), y = G - bh + 10 * U
      sheet(c, L[k], c => { c.moveTo(x, H); c.lineTo(x, y); if (r() > .6) { c.lineTo(x + bw * .5, y - 40 * U); c.lineTo(x + bw, y) } else c.lineTo(x + bw, y); c.lineTo(x + bw, H); c.closePath() }, .9)
      c.fillStyle = P.lit
      for (let yy = y + 26 * U; yy < G - 30 * U; yy += 46 * U) for (let xx = x + 18 * U; xx < x + bw - 28 * U; xx += 36 * U) if (r() > .62) { c.globalAlpha = .4 + r() * .6; c.fillRect(xx, yy, 16 * U, 22 * U) }
      c.globalAlpha = 1; x += bw + (r() * 22 - 8) * U
    }
  }))
  else if (s.setting === 'forest') for (let k = 0; k < 3; k++) back.push(layer(.32 + k * .2, c => { sheet(c, L[k], c => ridge(c, w, G - (120 - k * 55) * U, 26, seed + k), .9); spread(6 - k, (x, q) => tree(c, x, G - (112 - k * 50) * U, (1.35 + k * .45 + q * .5) * U, L[k], L[Math.min(3, k + 1)])) }))
  else {
    back.push(layer(.3, c => sheet(c, L[0], c => ridge(c, w, G - 260 * U, 105, seed), 1)))
    back.push(layer(.5, c => { sheet(c, L[1], c => ridge(c, w, G - 135 * U, 46, seed + 1), 1); if (s.setting === 'village') { spread(4, (x, q) => hut(c, x, G - 140 * U, (1 + q * .4) * U, L[2], P.lit)); spread(4, (x, q) => palm(c, x + 130 * U, G - 130 * U, (.95 + q * .5) * U, L[2], q - .45)) } else spread(5, (x, q) => tree(c, x, G - 130 * U, (.55 + q * .4) * U, L[2])) }))
  }
  back.push(layer(.85, c => sheet(c, L[2], c => ridge(c, w, G - 42 * U, 12, seed + 5), 1)))
  front.push(layer(1.18, c => { sheet(c, L[3], c => ridge(c, w, G + 118 * U, 14, seed + 6), 1.5); if (s.setting !== 'city') spread(34, (x, q) => sheet(c, L[3], c => { const y = G + 135 * U, h = (28 + q * 62) * U; c.moveTo(x - 8 * U, y); c.quadraticCurveTo(x, y - h * .5, x + (q - .5) * 40 * U, y - h); c.quadraticCurveTo(x + 14 * U, y - h * .4, x + 10 * U, y); c.closePath() }, .3)) }))
  return cache = { i, back, front, w }
}
const ground = () => H * (H > W ? .63 : H === W ? .68 : .72)
function glow(c, x, y, r, col, a = 1) {
  c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = a
  const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(.35, col + '66'); g.addColorStop(1, col + '00')
  c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore()
}
function prop(c, type, x, y, s, t, color) {
  const p = (f, d, k = .35) => sheet(c, f, d, k)
  c.save(); c.translate(x, y); c.scale(s, s)
  const q = U; U = 1
  if (type === 'lantern') {
    const f = .85 + .1 * Math.sin(t * 9) + .05 * Math.sin(t * 23)
    glow(c, 0, -46, 270, '#ff9d3c', .55 * f)
    p('#6b3322', c => c.roundRect(-13, -104, 26, 16, 5)); p('#ffb347', c => { c.moveTo(-26, -88); c.quadraticCurveTo(-48, -46, -26, -4); c.lineTo(26, -4); c.quadraticCurveTo(48, -46, 26, -88); c.closePath() })
    p('#ffe9a8', c => { c.moveTo(0, -74 - 5 * f); c.quadraticCurveTo(25, -34, 0, -18); c.quadraticCurveTo(-25, -34, 0, -74 - 5 * f) }, .1); p('#6b3322', c => c.roundRect(-30, -8, 60, 12, 5))
  } else if (type === 'paperboat') {
    p(color || '#fff6e2', c => { c.moveTo(-5, -62); c.lineTo(34, -8); c.lineTo(-40, -8); c.closePath() }); p(color || '#f6e6c8', c => { c.moveTo(-86, -24); c.lineTo(86, -24); c.lineTo(48, 18); c.lineTo(-48, 18); c.closePath() })
  } else if (type === 'boat') {
    p(color || '#7b3f2a', c => { c.moveTo(-250, -62); c.quadraticCurveTo(0, 30, 250, -62); c.quadraticCurveTo(170, 62, 0, 62); c.quadraticCurveTo(-170, 62, -250, -62) }, .8)
    p('#b8683f', c => { c.moveTo(-232, -50); c.quadraticCurveTo(0, 38, 232, -50); c.quadraticCurveTo(0, 62, -232, -50) }, .2)
  } else if (type === 'tree') tree(c, 0, 0, 1.4, color || P.land[1], P.land[3])
  else if (type === 'kite') {
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(0, 60); c.quadraticCurveTo(-60 + 20 * Math.sin(t * 2), 260, -190, 460); c.stroke()
    p(color || '#ff5d5d', c => { c.moveTo(0, -78); c.lineTo(62, 0); c.lineTo(0, 78); c.lineTo(-62, 0); c.closePath() }); p('#ffd166', c => { c.moveTo(0, -78); c.lineTo(62, 0); c.lineTo(0, 0); c.closePath() }, .1); p('#ffd166', c => { c.moveTo(0, 78); c.lineTo(22, 116); c.lineTo(-22, 116); c.closePath() }, .2)
  } else if (type === 'book') { p(color || '#d94f4f', c => c.roundRect(-72, -88, 144, 92, 8)); p('#fff4dc', c => { c.moveTo(0, -78); c.quadraticCurveTo(-34, -98, -64, -84); c.lineTo(-64, -10); c.quadraticCurveTo(-34, -22, 0, -6); c.quadraticCurveTo(34, -22, 64, -10); c.lineTo(64, -84); c.quadraticCurveTo(34, -98, 0, -78) }, .2)
  } else if (type === 'phone') { glow(c, 0, -60, 170, '#6fc7ff', .3); p('#1c2230', c => c.roundRect(-34, -122, 68, 122, 12)); p(color || '#8fdcff', c => c.roundRect(-27, -110, 54, 96, 6), .1)
  } else if (type === 'letter') { p(color || '#fff4dc', c => c.roundRect(-68, -88, 136, 90, 6)); p('#f1dcb6', c => { c.moveTo(-66, -86); c.lineTo(0, -34); c.lineTo(66, -86); c.closePath() }, .3); p('#d94f4f', c => blob(c, 0, -36, 13), .2)
  } else if (type === 'coin') { p('#d99a26', c => blob(c, 0, -46, 46)); p(color || '#ffd35c', c => blob(c, 0, -46, 36), .15); p('#d99a26', c => c.roundRect(-5, -68, 10, 44, 4), .1)
  } else if (type === 'heart') p(color || '#ff5470', c => { c.moveTo(0, 0); c.bezierCurveTo(-120, -80, -62, -160, 0, -102); c.bezierCurveTo(62, -160, 120, -80, 0, 0) }, .6)
  else if (type === 'flower') { p('#4f9a63', c => { c.moveTo(-5, 0); c.quadraticCurveTo(6, -50, -3, -100); c.lineTo(5, -100); c.quadraticCurveTo(14, -50, 6, 0); c.closePath() }); for (let k = 0; k < 6; k++) p(color || '#ff8fab', c => blob(c, 25 * Math.cos(k * TAU / 6), -110 + 25 * Math.sin(k * TAU / 6), 20), .2); p('#ffd35c', c => blob(c, 0, -110, 15), .2)
  } else if (type === 'bird') { const f = Math.sin(t * 14); p(color || '#fff4dc', c => { c.moveTo(-62, -6); c.quadraticCurveTo(-10, -34, 40, -16); c.lineTo(62, -8); c.lineTo(40, -2); c.quadraticCurveTo(0, 26, -62, -6) }); p(color || '#f1dcb6', c => { c.moveTo(-16, -12); c.quadraticCurveTo(-34, -12 - 74 * f, -4, -12 - 84 * f); c.quadraticCurveTo(24, -12 - 30 * f, 18, -10); c.closePath() }, .3)
  } else if (type === 'star') { glow(c, 0, -50, 170, '#ffe28a', .4); p(color || '#ffe28a', c => { for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * TAU / 10, r = k % 2 ? 24 : 56; c[k ? 'lineTo' : 'moveTo'](r * Math.cos(a), -50 + r * Math.sin(a)) } c.closePath() })
  } else if (type === 'lamp') { glow(c, 0, -470, 330, '#ffc861', .5); p(P.land[3], c => c.roundRect(-9, -440, 18, 450, 6)); p('#ffe9a8', c => blob(c, 0, -470, 32), .3); p(P.land[3], c => { c.moveTo(-52, -478); c.quadraticCurveTo(0, -545, 52, -478); c.closePath() })
  } else if (type === 'clock') { p('#7b3f2a', c => blob(c, 0, -80, 80)); p('#fff4dc', c => blob(c, 0, -80, 64), .2); for (const [a, l] of [[t * 1.2, 44], [t * .12 + 2, 30]]) p('#38243a', c => { c.moveTo(-5 * Math.cos(a), -80 - 5 * Math.sin(a)); c.lineTo(l * Math.sin(a), -80 - l * Math.cos(a)); c.lineTo(5 * Math.cos(a), -80 + 5 * Math.sin(a)); c.closePath() }, .1)
  } else if (type === 'box') { p(color || '#c98a4b', c => c.rect(-80, -120, 160, 124)); p('#e0ab6d', c => c.rect(-92, -140, 184, 36), .3); p('#d94f4f', c => c.rect(-12, -140, 24, 144), .1)
  } else if (type === 'table') { p(P.land[3], c => c.rect(-150, -130, 22, 136)); p(P.land[3], c => c.rect(128, -130, 22, 136)); p(color || '#b8683f', c => c.roundRect(-180, -152, 360, 30, 8), .6)
  } else if (type === 'umbrella') { p('#38243a', c => c.roundRect(-5, -150, 10, 160, 4)); p(color || '#ff5d5d', c => { c.moveTo(-130, -140); c.quadraticCurveTo(-110, -270, 0, -276); c.quadraticCurveTo(110, -270, 130, -140); c.quadraticCurveTo(98, -166, 66, -140); c.quadraticCurveTo(33, -166, 0, -140); c.quadraticCurveTo(-33, -166, -66, -140); c.quadraticCurveTo(-98, -166, -130, -140) }, .6) }
  U = q; c.restore()
}
const shade = (hex, k) => '#' + [1, 3, 5].map(i => Math.round(clamp(parseInt(hex.slice(i, i + 2), 16) * k, 0, 255)).toString(16).padStart(2, '0')).join('')
function limb(c, col, x, y, a, b, len, wid, tip, tipR) {
  const kx = x + Math.sin(a) * len, ky = y + Math.cos(a) * len, ex = kx + Math.sin(b) * len, ey = ky + Math.cos(b) * len
  const bar = (x, y, X, Y, w, w2) => { const n = Math.atan2(Y - y, X - x); c.moveTo(x + w * Math.sin(n), y - w * Math.cos(n)); c.lineTo(X + w2 * Math.sin(n), Y - w2 * Math.cos(n)); c.arc(X, Y, w2, n - Math.PI / 2, n + Math.PI / 2); c.lineTo(x - w * Math.sin(n), y + w * Math.cos(n)); c.arc(x, y, w, n + Math.PI / 2, n + Math.PI * 1.5) }
  if (tip) sheet(c, tip, c => blob(c, ex, ey, tipR), .25)
  sheet(c, col, c => bar(kx, ky, ex, ey, wid * .92, wid * .8), .25); sheet(c, col, c => bar(x, y, kx, ky, wid, wid * .92), .25)
  return [ex, ey]
}
// A jointed paper puppet. Origin is between the feet. About 520 units tall at size 1.
function actor(c, a, who, x, y, s, t, k, active) {
  const st = Math.floor(t * 12) / 12, pose = a.pose, moving = pose === 'walk', f = a.face === 'left' ? -1 : 1
  c.save(); c.translate(x, y)
  const step = st * 7.5, bob = moving ? -Math.abs(Math.sin(step)) * 14 : pose === 'cheer' ? -Math.abs(Math.sin(st * 8)) * 34 : Math.sin(st * 2.2 + x) * 3
  c.scale(s * f, s); const q = U; U = 1
  const seated = pose === 'sit' || pose === 'row', hip = seated ? -92 : -158, top = hip - 168
  c.save(); c.globalAlpha = .28; c.fillStyle = '#000'; c.beginPath(); if (!a.in) blob(c, 0, 4, 92, 13); c.fill(); c.restore()
  c.translate(0, bob); c.rotate(moving ? .035 + .02 * Math.sin(step) : pose === 'row' ? .1 * Math.sin(st * 2.6) : (a.mood === 'sad' ? .05 : 0) + .012 * Math.sin(st * 1.7))
  const skin = who.skin, cloth = who.top, low = who.bottom, long = who.wear !== 'shirt'
  const legs = seated ? [[1.3, .1], [1.5, .25]] : moving ? [[Math.sin(step) * .55, Math.sin(step) * .55 - Math.max(0, Math.cos(step)) * .6], [-Math.sin(step) * .55, -Math.sin(step) * .55 - Math.max(0, -Math.cos(step)) * .6]] : [[-.05, -.03], [.06, .04]]
  const arms = {
    stand: [[-.16, -.02], [.2, .32]], walk: [[-Math.sin(step) * .6, -Math.sin(step) * .6 + .35], [Math.sin(step) * .6, Math.sin(step) * .6 + .4]], sit: [[.35, 1.1], [.5, 1.25]],
    talk: [[-.14, .1], [.6 + .15 * Math.sin(st * 6), 1.75 + .3 * Math.sin(st * 5)]], wave: [[-.14, .02], [2.1, 2.75 + .35 * Math.sin(st * 9)]], point: [[-.14, .05], [1.5, 1.58 + .04 * Math.sin(st * 4)]],
    hold: [[.55, 1.45], [.6, 1.55]], cheer: [[-2.5 + .2 * Math.sin(st * 9), -2.85], [2.5 + .2 * Math.sin(st * 9 + 1), 2.85]], row: [[.8 + .35 * Math.sin(st * 2.6), 1.3], [1 + .35 * Math.sin(st * 2.6), 1.45]], think: [[.5, 1.3], [.55, 2.65]]
  }[pose]
  const hands = []
  hands[0] = limb(c, shade(cloth, .72), -44, top + 34, arms[0][0], arms[0][1], 62, 17, skin, 18)
  if (who.hair === 'long') sheet(c, who.haircolor, c => c.roundRect(-68, top - 118, 126, 200, 52), .4)
  if (who.hair === 'braids') sheet(c, who.haircolor, c => { blob(c, -60, top - 4, 17, 60, .12); blob(c, -64, top + 62, 13) }, .3)
  for (const n of [0, 1]) limb(c, shade(low, n ? 1 : .76), n ? 24 : -22, hip, legs[n][0], legs[n][1], 74, 24, who.shoes, 24)
  if (long) sheet(c, cloth, c => { const e = who.wear === 'long' && !seated ? 76 : seated ? 20 : 34, z = moving ? 12 * Math.sin(step) : 0; c.moveTo(-40, top + 6); c.quadraticCurveTo(0, top - 10, 40, top + 6); c.lineTo(58, top + 100); c.quadraticCurveTo(66 + z, hip, 88 + z, hip + e); c.quadraticCurveTo(0, hip + e + 24, -88 + z, hip + e); c.quadraticCurveTo(-64, hip, -56, top + 100); c.closePath() }, .5)
  else sheet(c, cloth, c => { c.moveTo(-46, top + 8); c.quadraticCurveTo(0, top - 12, 46, top + 8); c.lineTo(60, hip + 16); c.quadraticCurveTo(0, hip + 34, -60, hip + 16); c.closePath() }, .5)
  sheet(c, who.trim, c => { const yy = long ? hip + (who.wear === 'long' && !seated ? 62 : seated ? 8 : 20) : top + 92, h = 13; c.rect(long ? -76 : -53, yy, long ? 152 : 106, h) }, .1)
  // head
  c.save(); c.translate(0, top - 58); c.rotate((a.mood === 'sad' ? .12 : 0) + (pose === 'think' ? .1 : 0) + .03 * Math.sin(st * 2 + 1))
  sheet(c, shade(skin, .82), c => c.roundRect(-17, 34, 34, 42, 12), .2)
  sheet(c, skin, c => blob(c, 0, 0, 68, 72), .5)
  sheet(c, skin, c => blob(c, -62, 8, 13, 17), .2)
  const h = who.haircolor
  if (who.hair !== 'bald' && who.hair !== 'scarf' && who.hair !== 'cap') sheet(c, h, c => { c.moveTo(-74, 14); c.bezierCurveTo(-96, -108, 84, -122, 72, -10); c.quadraticCurveTo(34, -22, 20, -46); c.quadraticCurveTo(-16, -14, -54, -14); c.quadraticCurveTo(-52, 8, -74, 14) }, .35)
  if (who.hair === 'bun') sheet(c, h, c => blob(c, -42, -84, 34), .4)
  if (who.hair === 'curly') for (let n = 0; n < 8; n++) sheet(c, h, c => blob(c, -72 + n * 19, -44 - 34 * Math.sin((n + .5) / 8 * Math.PI), 25), .25)
  if (who.hair === 'cap') { sheet(c, h, c => blob(c, -50, -6, 24, 28), .2); sheet(c, who.trim, c => { c.moveTo(-74, -20); c.bezierCurveTo(-76, -104, 72, -104, 70, -22); c.quadraticCurveTo(110, -22, 116, -8); c.quadraticCurveTo(20, -22, -74, -20) }, .4) }
  if (who.hair === 'scarf') sheet(c, who.trim, c => { c.moveTo(40, -58); c.bezierCurveTo(-10, -108, -92, -72, -84, 10); c.quadraticCurveTo(-88, 74, -58, 104); c.lineTo(46, 104); c.quadraticCurveTo(34, 76, 14, 66); c.quadraticCurveTo(-52, 40, -40, -10); c.quadraticCurveTo(-20, -44, 40, -58) }, .4)
  const m = a.mood, blink = (t * .9 + x) % 4.1 < .12, ink = '#2a1620'
  c.fillStyle = 'rgba(255,90,80,.26)'; c.beginPath(); blob(c, -18, 24, 14, 10); blob(c, 50, 24, 11, 10); c.fill()
  c.fillStyle = ink; c.strokeStyle = ink; c.lineWidth = 5; c.lineCap = 'round'
  for (const ex of [-4, 42]) { c.beginPath(); if (blink || (m === 'happy' && pose === 'cheer')) { c.arc(ex, 4, 9, Math.PI * 1.1, Math.PI * 1.9); c.stroke() } else { blob(c, ex, 2, m === 'surprised' ? 9 : 7.5, m === 'surprised' ? 12 : 10); c.fill(); c.fillStyle = '#fff'; c.beginPath(); blob(c, ex + 2.5, -2, 2.6); c.fill(); c.fillStyle = ink } }
  const br = { sad: .3, worried: .28, angry: -.32, surprised: 0, happy: -.03, calm: 0 }[m], by = m === 'surprised' ? -28 : m === 'happy' ? -25 : -20
  for (const [ex, d] of [[-4, 1], [42, -1]]) { c.beginPath(); c.moveTo(ex - 11, by + d * br * 18); c.quadraticCurveTo(ex, by - 5, ex + 11, by - d * br * 18); c.stroke() }
  c.beginPath()
  const speaking = pose === 'talk' && active, op = speaking ? 4 + 9 * Math.abs(Math.sin(st * 11)) : 0
  if (speaking && m === 'happy') { c.fillStyle = '#7a2230'; c.moveTo(1, 28); c.quadraticCurveTo(21, 46 + op * 2, 42, 28); c.quadraticCurveTo(21, 33, 1, 28); c.fill() }
  else if (speaking || m === 'surprised') { c.fillStyle = '#7a2230'; blob(c, 20, 36, m === 'surprised' ? 9 : 13, op || 12); c.fill() }
  else if (m === 'happy') { c.fillStyle = '#7a2230'; c.moveTo(1, 29); c.quadraticCurveTo(21, 58, 42, 29); c.quadraticCurveTo(21, 36, 1, 29); c.fill() }
  else { c.moveTo(7, 37); c.quadraticCurveTo(21, m === 'sad' || m === 'worried' ? 25 : m === 'angry' ? 30 : 45, 35, 37); c.stroke() }
  if (who.beard) sheet(c, who.beard, c => { c.moveTo(-46, 22); c.quadraticCurveTo(-6, 56, 2, 46); c.quadraticCurveTo(22, 58, 42, 46); c.quadraticCurveTo(56, 40, 62, 20); c.quadraticCurveTo(66, 92, 18, 108); c.quadraticCurveTo(-36, 92, -46, 22) }, .3)
  c.restore()
  hands[1] = limb(c, cloth, 42, top + 36, arms[1][0], arms[1][1], 62, 18, skin, 19)
  if (pose === 'row') sheet(c, '#c98a4b', c => { const [hx, hy] = hands[1]; const n = .5 + .25 * Math.sin(st * 2.6); c.moveTo(hx - Math.sin(n) * 150 - 5, hy - Math.cos(n) * 150); c.lineTo(hx + Math.sin(n) * 190, hy + Math.cos(n) * 190); c.lineTo(hx + Math.sin(n) * 190 + 16, hy + Math.cos(n) * 190); c.lineTo(hx - Math.sin(n) * 150 + 6, hy - Math.cos(n) * 150); c.closePath() }, .4)
  if (a.holds) prop(c, a.holds, hands[1][0] + 6, hands[1][1] + (a.holds === 'lantern' ? 96 : a.holds === 'umbrella' ? 10 : 28), .82, t, a.color)
  U = q; c.restore()
}
function weather(c, type, t, seed, front) {
  const r = rng(seed)
  c.save()
  if (type === 'rain' && front) { c.strokeStyle = 'rgba(205,225,240,.42)'; c.lineWidth = 3 * U; c.beginPath(); for (let k = 0; k < 150; k++) { const v = 1.5 + r(), x = r() * W * 1.3, y = ((r() + t * v) % 1) * H * 1.15 - .1 * H, l = 46 * U * v * .7; c.moveTo(x - y * .16, y); c.lineTo(x - y * .16 - l * .16, y + l) } c.stroke(); const z = t % 4.3; if (z < .09 || (z > .16 && z < .21)) { c.fillStyle = 'rgba(210,228,255,.2)'; c.fillRect(0, 0, W, H) } }
  if (type === 'snow' && front) { c.fillStyle = '#fff'; for (let k = 0; k < 90; k++) { const v = .05 + r() * .08, x = r() * W, y = ((r() + t * v) % 1) * H * 1.05, q = (3 + r() * 7) * U; c.globalAlpha = .55 + r() * .4; c.beginPath(); blob(c, x + Math.sin(t + k) * 24 * U, y, q); c.fill() } }
  if (type === 'stars' && !front) { c.fillStyle = '#fff6d8'; for (let k = 0; k < 70; k++) { const x = r() * W, y = r() * H * .42, q = (2 + r() * 4) * U; c.globalAlpha = .35 + .6 * Math.abs(Math.sin(t * (.6 + r()) + k)); c.beginPath(); c.moveTo(x, y - q * 2); c.quadraticCurveTo(x, y, x + q * 2, y); c.quadraticCurveTo(x, y, x, y + q * 2); c.quadraticCurveTo(x, y, x - q * 2, y); c.quadraticCurveTo(x, y, x, y - q * 2); c.fill() } }
  if (type === 'fireflies' && front) for (let k = 0; k < 26; k++) { const x = r() * W + Math.sin(t * .7 + k) * 60 * U, y = H * (.3 + r() * .4) + Math.cos(t * .9 + k * 2) * 40 * U; glow(c, x, y, (16 + r() * 22) * U, '#ffe07a', .4 + .6 * Math.max(0, Math.sin(t * 2 + k * 1.7))) }
  if (type === 'petals' && front) for (let k = 0; k < 34; k++) { const v = .06 + r() * .07, x = r() * W * 1.2, y = ((r() + t * v) % 1) * H * 1.1; c.save(); c.translate(x + Math.sin(t + k) * 50 * U, y); c.rotate(t * (1 + r()) + k); sheet(c, ['#ff9fb6', '#ffd0d8', '#ffb38a'][k % 3], c => blob(c, 0, 0, 15 * U, 8 * U), .2); c.restore() }
  if (type === 'fog' && front) for (let k = 0; k < 5; k++) { const x = ((r() + t * .02 * (k % 2 ? 1 : -1) + 2) % 1.4 - .2) * W, y = ground() - r() * 330 * U; const g = c.createRadialGradient(x, y, 0, x, y, 560 * U); g.addColorStop(0, 'rgba(210,220,230,.3)'); g.addColorStop(1, 'rgba(210,220,230,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H) }
  c.restore()
}
const font = px => `700 ${px}px "PaperStory", "Noto Sans", system-ui, sans-serif`
function split(text) {
  text = text.trim().normalize('NFC')
  if (!/^(zh|ja|th|km|lo|my)/.test(story.lang)) return { words: text.split(/\s+/), gap: ' ' }
  const words = []
  for (const x of new Intl.Segmenter(story.lang, { granularity: 'word' }).segment(text)) x.isWordLike || !words.length ? words.push(x.segment) : words[words.length - 1] += x.segment
  return { words, gap: '' }
}
function wrap(c, text, px, max) {
  c.font = font(px); const { words, gap } = split(text), g = c.measureText(gap).width, lines = []; let line, n = 0
  for (const w of words) { const ww = c.measureText(w).width; if (!line || line.width + g + ww > max) lines.push(line = { width: -g, words: [] }); line.words.push({ w, ww, n: n++ }); line.width += g + ww }
  return { lines, g, words }
}
function drawLines(c, L, y, lh, colour, stroke) {
  const rtl = /^(ar|fa|ur|he)/.test(story.lang); c.direction = rtl ? 'rtl' : 'ltr'; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.lineJoin = 'round'
  L.lines.forEach((l, i) => { let x = rtl ? (W + l.width) / 2 : (W - l.width) / 2; for (const w of l.words) { if (rtl) x -= w.ww; c.lineWidth = stroke; c.strokeStyle = 'rgba(10,6,18,.78)'; c.strokeText(w.w, x, y + i * lh); c.fillStyle = colour(w.n); c.fillText(w.w, x, y + i * lh); x += rtl ? -L.g : w.ww + L.g } })
}
function caption(c, s, t) {
  const px = (W > H ? 52 : 62) * U, lh = px * 1.4, L = wrap(c, s.text, px, W * (W > H ? .7 : .84)), end = s.speak, w = L.words.map(x => x.length + 2), sum = w.reduce((a, b) => a + b, 0)
  let acc = 0; const at = w.map(x => { const v = .2 + acc / sum * (end - .2); acc += x; return v })
  let now = 0; at.forEach((v, i) => { if (t >= v) now = i })
  const li = L.lines.findIndex(l => l.words.some(x => x.n === now)), from = li - li % 2, show = L.lines.slice(from, from + 2)
  const born = at[show[0].words[0].n], k = ease((t - born + .1) / .22)
  c.save(); c.globalAlpha = k; c.translate(0, (1 - k) * 18 * U)
  drawLines(c, { ...L, lines: show }, H * (H > W ? .775 : H === W ? .835 : .875), lh, n => n === now && t < end + .25 ? '#ffd35c' : n <= now ? '#ffffff' : 'rgba(255,255,255,.62)', 11 * U)
  c.restore()
}
function headline(c, text, t, dur) {
  const inn = ease(t / .45), out = 1 - ease((t - dur + .3) / .3); if (inn * out <= 0) return
  let px = (W > H ? 104 : W === H ? 80 : 118) * U, L; do { L = wrap(c, text, px, W * .84); px *= .92 } while (L.lines.length > 3 || L.lines.some(l => l.width > W * .86)); px /= .92
  const y = H * (H > W ? .155 : W === H ? .1 : .16) + (L.lines.length === 1 ? px * .5 : 0)
  c.save(); c.globalAlpha = inn * out; c.translate(W / 2, y); c.scale(lerp(.9, 1, inn), lerp(.9, 1, inn)); c.translate(-W / 2, -y)
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 24 * U; c.shadowOffsetY = 9 * U
  drawLines(c, L, y, px * 1.18, () => '#fff4dc', 13 * U); c.restore()
}
function scene(c, i, t) {
  const s = story.scenes[i], b = build(i), k = clamp(t / s.duration), G = ground(); P = TIMES[s.time]
  const e = lerp(k, ease(k), .5), base = { wide: 1, medium: 1.22, close: 1.55 }[s.shot]
  const zoom = base * (s.camera === 'push' ? lerp(1, 1.12, e) : s.camera === 'pull' ? lerp(1.12, 1, e) : 1.05), pan = (s.camera === 'left' ? lerp(.09, -.09, e) : s.camera === 'right' ? lerp(-.09, .09, e) : 0) * W
  const fx = (s.focus - .5) * W, fy = G - (s.shot === 'close' ? 330 : 190) * U
  const place = (z, draw) => { const q = 1 + (zoom - 1) * (.35 + .65 * z); c.save(); c.translate(W / 2, fy); c.scale(q, q); c.translate(-W / 2 - (fx * (base - 1) * 1.4 + pan) * z, -fy); draw(); c.restore() }
  const put = l => place(l.z, () => c.drawImage(l.c, (W - b.w) / 2 + (l.sway ? Math.sin(t * 1.3 + l.z * 9) * l.sway * U : 0), l.sway ? Math.sin(t * 1.7 + l.z * 7) * 5 * U : 0))
  b.back.forEach((l, n) => { put(l); if (!n && s.setting !== 'room') weather(c, s.weather, t, 5 + i, false) })
  place(1, () => {
    const wet = s.setting === 'sea' || s.setting === 'river'
    const pr = (p, n) => {
      let x = lerp(p.x, p.to, ease(k)) * W, y = G + (p.y || 0) * H, rot = 0; const m = p.motion
      if (m === 'float') { y += Math.sin(t * 1.9 + n * 1.3) * 9 * U; rot = .045 * Math.sin(t * 1.5 + n) }
      if (m === 'rise') y -= ease(k) * .3 * H
      if (m === 'drop') y -= (1 - Math.min(1, t / .7) ** 2) * .5 * H
      if (m === 'fly') { y += Math.sin(t * 2 + n) * 34 * U; rot = .1 * Math.sin(t * 1.6 + n) }
      if (m === 'spin') rot = t * 1.4
      if (m === 'swing') rot = .16 * Math.sin(t * 2.2 + n)
      c.save(); c.translate(x, y); c.rotate(rot); prop(c, p.type, 0, 0, p.size * U, t + n, p.color)
      if (p.lit) prop(c, 'lantern', 0, -12 * p.size * U, p.size * .62 * U, t + n); c.restore()
    }
    s.props.filter(p => !p.front).forEach(pr)
    s.actors.forEach((a, n) => {
      const x = lerp(a.x, a.to, a.pose === 'walk' ? k : ease(k)) * W, y = G + a.y * H, who = story.cast[a.who]
      if (a.in) { c.save(); c.translate(x, y + Math.sin(t * 1.6) * 10 * U); c.rotate(.035 * Math.sin(t * 1.3)); actor(c, a, who, -20 * U, -10 * U, who.size * U, t, k, true); prop(c, 'boat', 0, 0, 1.25 * U, t); c.restore() }
      else actor(c, a, who, x, y + (wet ? 40 * U : 0), who.size * U, t, k, t < s.speak)
    })
    s.props.filter(p => p.front).forEach((p, n) => pr(p, n + 5))
  })
  b.front.forEach(put); weather(c, s.weather, t, 5 + i, true)
}
function frame(c, t) {
  let i = story.scenes.findIndex(s => t < s.start + s.duration); if (i < 0) i = story.scenes.length - 1
  const s = story.scenes[i], lt = t - s.start
  c.setTransform(1, 0, 0, 1, 0, 0); scene(c, i, lt)
  // Darken edges so captions stay readable.
  const g = c.createLinearGradient(0, H * .66, 0, H); g.addColorStop(0, 'rgba(6,4,14,0)'); g.addColorStop(1, 'rgba(6,4,14,.6)'); c.fillStyle = g; c.fillRect(0, H * .6, W, H * .4)
  const g2 = c.createLinearGradient(0, 0, 0, H * .3); if (s.headline) { g2.addColorStop(0, 'rgba(6,4,14,.5)'); g2.addColorStop(1, 'rgba(6,4,14,0)'); c.fillStyle = g2; c.fillRect(0, 0, W, H * .3) }
  if (s.headline) headline(c, s.headline, lt + (i ? 0 : .5), i === story.scenes.length - 1 ? 1e9 : s.duration)
  if (s.text) caption(c, s, lt)
  if (story.credit && i === story.scenes.length - 1) { c.font = font(34 * U); c.textAlign = 'center'; c.direction = 'ltr'; c.fillStyle = 'rgba(255,255,255,.75)'; c.fillText(story.credit, W / 2, H * (H > W ? .885 : W === H ? .975 : .965)) }
  // A sheet of paper sweeps over each cut.
  for (const n of story.scenes.slice(1)) { const d = (t - n.start) / .34; if (Math.abs(d) < 1) { const x = -d * W * 1.45, col = TIMES[n.time].sky; for (const [o, f] of [[-.09, 3], [0, 1]]) sheet(c, col[f], c => { const l = x - W * .72 + o * W * Math.sign(-1), rr = x + W * 1.72 - o * W; c.moveTo(l, -40 * U); for (let y = -40 * U; y <= H + 80 * U; y += 48 * U) c.lineTo(l + ((y / (48 * U)) & 1 ? 18 : -18) * U, y); for (let y = H + 80 * U; y >= -40 * U; y -= 48 * U) c.lineTo(rr + ((y / (48 * U)) & 1 ? 18 : -18) * U, y); c.closePath() }, 2) } }
  if (!grain) { grain = canvas(256, 256); const x = grain.getContext('2d'), d = x.createImageData(256, 256), r = rng(3); for (let k = 0; k < d.data.length; k += 4) { d.data[k] = d.data[k + 1] = d.data[k + 2] = r() > .5 ? 255 : 0; d.data[k + 3] = r() * 17 } x.putImageData(d, 0, 0) }
  c.fillStyle = c.createPattern(grain, 'repeat'); c.fillRect(0, 0, W, H)
}
function load(data) { story = data; W = data.width; H = data.height; U = Math.min(W, H) / 1080; cache = {}; grain = null }
return { load, frame, TIMES, SETTINGS, POSES, MOODS, HAIR, WEARS, PROPS, MOTIONS, WEATHER, CAMERAS }
})()
if (typeof module !== 'undefined') module.exports = PAPER
