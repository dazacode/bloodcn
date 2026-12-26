// Icon pass for the bloodcn web demo. pkg/ui/web (v0.0.23) ships the icon plane but its
// Canvas/WebGPU renderer does not draw it yet, so this maps the SF Symbol names bloodcn uses
// to Lucide-style 24x24 strokes (Lucide is ISC licensed) and paints them on the label canvases.
const dec = new TextDecoder()
const R = (x, y, w, h, r) => 'M' + (x + r) + ' ' + y + 'h' + (w - 2 * r) + 'a' + r + ' ' + r + ' 0 0 1 ' + r + ' ' + r + 'v' + (h - 2 * r) +
  'a' + r + ' ' + r + ' 0 0 1-' + r + ' ' + r + 'h-' + (w - 2 * r) + 'a' + r + ' ' + r + ' 0 0 1-' + r + '-' + r + 'v-' + (h - 2 * r) +
  'a' + r + ' ' + r + ' 0 0 1 ' + r + '-' + r + 'z'
const C = (cx, cy, r) => 'M' + (cx + r) + ' ' + cy + 'a' + r + ' ' + r + ' 0 1 1-' + 2 * r + ' 0 ' + r + ' ' + r + ' 0 0 1 ' + 2 * r + ' 0z'
const BADGE = 'M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z'
const DROP = 'M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z'
const COPY = [R(8, 8, 14, 14, 2), 'M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2']
const CHECK = 'm9 12 2 2 4-4'
const GEAR = 'M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z'
// Each entry: list of path strings. Prefix "F" fills, "X" cuts out (for *.fill glyph holes), "T" draws text.
const P = {
  'chevron.down': ['m6 9 6 6 6-6'], 'chevron.up': ['m18 15-6-6-6 6'], 'chevron.left': ['m15 18-6-6 6-6'], 'chevron.right': ['m9 18 6-6-6-6'],
  'chevron.up.chevron.down': ['m7 15 5 5 5-5', 'm7 9 5-5 5 5'],
  'arrow.left': ['m12 19-7-7 7-7', 'M19 12H5'], 'arrow.right': ['M5 12h14', 'm12 5 7 7-7 7'], 'arrow.up': ['m5 12 7-7 7 7', 'M12 19V5'],
  'arrow.left.arrow.right': ['M8 3 4 7l4 4', 'M4 7h16', 'm16 21 4-4-4-4', 'M20 17H4'],
  'sidebar.left': [R(3, 3, 18, 18, 2), 'M9 3v18'],
  'checkmark': ['M20 6 9 17l-5-5'],
  'checkmark.seal': [BADGE, CHECK], 'checkmark.seal.fill': ['F' + BADGE, 'X' + CHECK],
  'checkmark.circle': [C(12, 12, 10), CHECK], 'checkmark.circle.fill': ['F' + C(12, 12, 10), 'X' + CHECK],
  'xmark': ['M18 6 6 18', 'm6 6 12 12'], 'xmark.circle.fill': ['F' + C(12, 12, 10), 'Xm15 9-6 6', 'Xm9 9 6 6'],
  'info.circle': [C(12, 12, 10), 'M12 16v-4', 'M12 8h.01'],
  'exclamationmark.circle': [C(12, 12, 10), 'M12 8v4', 'M12 16h.01'],
  'exclamationmark.triangle': ['m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3', 'M12 9v4', 'M12 17h.01'],
  'text.alignleft': ['M15 12H3', 'M17 18H3', 'M21 6H3'], 'text.aligncenter': ['M17 12H7', 'M19 18H5', 'M21 6H3'], 'text.alignright': ['M21 12H9', 'M21 18H7', 'M21 6H3'],
  'sun.max': [C(12, 12, 4), 'M12 2v2', 'M12 20v2', 'm4.93 4.93 1.41 1.41', 'm17.66 17.66 1.41 1.41', 'M2 12h2', 'M20 12h2', 'm6.34 17.66-1.41 1.41', 'm19.07 4.93-1.41 1.41'],
  'moon': ['M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z'],
  'square.on.square': COPY, 'doc.on.doc': COPY,
  'square.grid.2x2': [R(3, 3, 7, 7, 1), R(14, 3, 7, 7, 1), R(14, 14, 7, 7, 1), R(3, 14, 7, 7, 1)],
  'rectangle.portrait.and.arrow.right': ['M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4', 'm16 17 5-5-5-5', 'M21 12H9'],
  'plus.forwardslash.minus': ['M12 3v14', 'M5 10h14', 'M5 21h14'],
  'person': ['M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2', C(12, 7, 4)],
  'person.badge.plus': ['M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2', C(9, 7, 4), 'M19 8v6', 'M22 11h-6'],
  'face.smiling': [C(12, 12, 10), 'M8 14s1.5 2 4 2 4-2 4-2', 'M9 9h.01', 'M15 9h.01'],
  'drop': [DROP], 'drop.fill': ['F' + DROP],
  'doc.text': ['M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z', 'M14 2v4a2 2 0 0 0 2 2h4', 'M10 9H8', 'M16 13H8', 'M16 17H8'],
  'cursorarrow.rays': ['M14 4.1 12 6', 'm5.1 8-2.9-.8', 'm6 12-1.9 2', 'M7.2 2.2 8 5.1', 'M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z'],
  'bubble.left.and.bubble.right': ['M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z', 'M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1'],
  'textformat': ['TAa'],
  'tablecells': [R(3, 3, 18, 18, 2), 'M12 3v18', 'M3 9h18', 'M3 15h18'],
  'paintpalette': ['M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z', 'M13.5 6.5h.01', 'M17.5 10.5h.01', 'M6.5 12.5h.01', 'M8.5 7.5h.01'],
  'bold': ['M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8'],
  'italic': ['M19 4h-9', 'M14 20H5', 'M15 4 9 20'], 'underline': ['M6 4v6a6 6 0 0 0 12 0V4', 'M4 20h16'],
  'calendar': ['M8 2v4', 'M16 2v4', R(3, 4, 18, 18, 2), 'M3 10h18'],
  'creditcard': [R(2, 5, 20, 14, 2), 'M2 10h20'],
  'ellipsis': ['M12 12h.01', 'M19 12h.01', 'M5 12h.01'],
  'envelope': [R(2, 4, 20, 16, 2), 'm22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7'],
  'gearshape': [GEAR, C(12, 12, 3)],
  'magnifyingglass': ['m21 21-4.34-4.34', C(11, 11, 8)],
  'sparkles': ['M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z', 'M20 3v4', 'M22 5h-4'],
  'clock': [C(12, 12, 10), 'M12 6v6l4 2'],
  'minus': ['M5 12h14'], 'plus': ['M5 12h14', 'M12 5v14'],
  'photo': [R(3, 3, 18, 18, 2), C(9, 9, 2), 'm21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21'],
  'shippingbox': ['M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z', 'M12 22V12', 'm3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7', 'm7.5 4.27 9 5.15'],
}
const cache = new Map()
const path = d => { let p = cache.get(d); if (!p) { p = new Path2D(d); cache.set(d, p) } return p }
export const missing = new Set()
globalThis.__bloodcnMissingIcons = missing

// The host's HTML text fields use a fixed light ink; take the theme's foreground and face from
// the frame's largest text run (the page title) so editing reads correctly in light themes too.
let lastInk = '', lastMono = null
export function syncFieldInk(frame, surface) {
  if (!frame || !frame.runs || !frame.runs.length || !surface) return
  let best = null
  for (const r of frame.runs) if (!r.overlay && (!best || r.size > best.size)) best = r
  if (!best) return
  const mono = best.face === 4 || best.face === 6
  if (best.ink !== lastInk) { lastInk = best.ink; surface.style.setProperty('--bloodcn-ink', best.ink) }
  if (mono !== lastMono) {
    lastMono = mono
    surface.style.setProperty('--bloodcn-font', mono ? 'ui-monospace,SFMono-Regular,Menlo,monospace' : 'system-ui,sans-serif')
  }
}

export function drawIcons(frame, baseInk, overlayInk, scale) {
  if (!frame || !frame.iconCount || !frame.icons) return
  const dv = new DataView(frame.icons.buffer, frame.icons.byteOffset, frame.icons.byteLength)
  const cdv = frame.clips ? new DataView(frame.clips.buffer, frame.clips.byteOffset, frame.clips.byteLength) : null
  for (let i = 0; i < frame.iconCount; i++) {
    const p = i * 48
    const x = dv.getFloat32(p, true), y = dv.getFloat32(p + 4, true), w = dv.getFloat32(p + 8, true), h = dv.getFloat32(p + 12, true)
    const kind = dv.getUint8(p + 42)
    const ctx = (kind & 128) ? overlayInk : baseInk
    if (!ctx) continue
    const off = dv.getUint32(p + 32, true), len = dv.getUint32(p + 36, true)
    if (off + len > frame.text.length) continue
    const name = dec.decode(frame.text.subarray(off, off + len))
    const def = P[name]
    if (!def) { missing.add(name); continue }
    let clip = [dv.getFloat32(p + 16, true), dv.getFloat32(p + 20, true), dv.getFloat32(p + 24, true), dv.getFloat32(p + 28, true)]
    if (kind & 64) {
      const slot = dv.getUint32(p + 16, true)
      clip = cdv && (slot + 1) * 32 <= cdv.byteLength
        ? [cdv.getFloat32(slot * 32, true), cdv.getFloat32(slot * 32 + 4, true), cdv.getFloat32(slot * 32 + 8, true), cdv.getFloat32(slot * 32 + 12, true)]
        : [0, 0, 0, 0]
    }
    const r = dv.getUint8(p + 44), g = dv.getUint8(p + 45), b = dv.getUint8(p + 46), a = dv.getUint8(p + 47)
    const sm = dv.getUint16(p + 40, true) / 16
    const size = sm > 0 ? Math.min(sm, Math.max(w, h) || sm) : Math.min(w, h)
    if (!(size > 0)) continue
    const col = 'rgba(' + r + ',' + g + ',' + b + ',' + (a / 255) + ')'
    ctx.save()
    ctx.setTransform(scale, 0, 0, scale, 0, 0)
    if (!(clip[0] === 0 && clip[1] === 0 && clip[2] === 0 && clip[3] === 0)) {
      ctx.beginPath(); ctx.rect(clip[0], clip[1], Math.max(0, clip[2]), Math.max(0, clip[3])); ctx.clip()
    }
    ctx.translate(x + (w - size) / 2, y + (h - size) / 2)
    ctx.scale(size / 24, size / 24)
    ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.lineJoin = 'round'
    ctx.strokeStyle = col; ctx.fillStyle = col
    for (const d of def) {
      const k = d[0]
      if (k === 'T') {
        ctx.font = '600 15px ui-sans-serif, system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
        ctx.fillText(d.slice(1), 12, 13)
      } else if (k === 'F') {
        ctx.fill(path(d.slice(1)))
      } else if (k === 'X') {
        ctx.globalCompositeOperation = 'destination-out'; ctx.lineWidth = 2.4
        ctx.stroke(path(d.slice(1)))
        ctx.globalCompositeOperation = 'source-over'; ctx.lineWidth = 2
      } else {
        ctx.stroke(path(d))
      }
    }
    ctx.restore()
  }
}
