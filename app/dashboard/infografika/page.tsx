'use client'
import React, { useState, useRef, useCallback, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

// ── Platform definitions ─────────────────────────────────────────────────────

const templates = [
  {
    id: 'uzum', name: 'Uzum Market', size: '1000 × 1000', canvasW: 1000, canvasH: 1000,
    accent: '#FF6B00', bg: '#FF6B00',
    logo: (<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><text x="50%" y="52%" dominantBaseline="central" textAnchor="middle" fontFamily="Arial Black,Arial,sans-serif" fontWeight="900" fontSize="22" fill="#fff">U</text></svg>),
  },
  {
    id: 'ozon', name: 'Ozon.uz', size: '900 × 1200', canvasW: 900, canvasH: 1200,
    accent: '#005BFF', bg: '#005BFF',
    logo: (<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><text x="50%" y="52%" dominantBaseline="central" textAnchor="middle" fontFamily="Arial Black,Arial,sans-serif" fontWeight="900" fontSize="11" fill="#fff" letterSpacing="0.5">OZON</text></svg>),
  },
  {
    id: 'wildberries', name: 'Wildberries', size: '900 × 1200', canvasW: 900, canvasH: 1200,
    accent: '#CB11AB', bg: '#CB11AB',
    logo: (<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><text x="50%" y="52%" dominantBaseline="central" textAnchor="middle" fontFamily="Arial Black,Arial,sans-serif" fontWeight="900" fontSize="13" fill="#fff">WB</text></svg>),
  },
  {
    id: 'instagram', name: 'Instagram', size: '1080 × 1080', canvasW: 1080, canvasH: 1080,
    accent: '#E1306C', bg: 'linear-gradient(135deg,#833AB4 0%,#E1306C 60%,#F77737 100%)',
    logo: (<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><rect x="6" y="7" width="20" height="18" rx="5" stroke="white" strokeWidth="2" fill="none"/><circle cx="16" cy="16" r="5" stroke="white" strokeWidth="2" fill="none"/><circle cx="23" cy="10" r="1.5" fill="white"/></svg>),
  },
  {
    id: 'telegram', name: 'Telegram', size: '1280 × 720', canvasW: 1280, canvasH: 720,
    accent: '#2AABEE', bg: '#2AABEE',
    logo: (<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M4 16L28 5L20 27L15 20L4 16Z" stroke="white" strokeWidth="2" strokeLinejoin="round" fill="none"/><path d="M15 20L19 16" stroke="white" strokeWidth="2" strokeLinecap="round"/></svg>),
  },
  {
    id: 'yandex', name: 'Yandex Market', size: '900 × 1200', canvasW: 900, canvasH: 1200,
    accent: '#FC3F1D', bg: '#FC3F1D',
    logo: (<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><text x="50%" y="52%" dominantBaseline="central" textAnchor="middle" fontFamily="Arial Black,Arial,sans-serif" fontWeight="900" fontSize="22" fill="#fff">Я</text></svg>),
  },
]

type Template = typeof templates[number]

// ═══════════════════════════════════════════════════════════════════════════════
// STEP 1 — COLOR INTELLIGENCE
// ═══════════════════════════════════════════════════════════════════════════════

interface RGB { r: number; g: number; b: number }
interface ColorProfile {
  primary: RGB; secondary: RGB; accent: RGB
  isDark: boolean; isLight: boolean; isColorful: boolean
  luminance: number
}

function hex(c: RGB) { return `#${[c.r,c.g,c.b].map(v=>v.toString(16).padStart(2,'0')).join('')}` }
function hexToRgb(h: string): RGB {
  const s = h.replace('#','')
  const n = parseInt(s.length===3 ? s.split('').map(c=>c+c).join('') : s, 16)
  return { r:(n>>16)&255, g:(n>>8)&255, b:n&255 }
}
function lum(c: RGB) { return (0.299*c.r + 0.587*c.g + 0.114*c.b) / 255 }
function sat(c: RGB) { const mx=Math.max(c.r,c.g,c.b),mn=Math.min(c.r,c.g,c.b); return mx>0?(mx-mn)/mx:0 }
function dist(a: RGB, b: RGB) { return Math.sqrt((a.r-b.r)**2+(a.g-b.g)**2+(a.b-b.b)**2) }
function mix(a: RGB, b: RGB, t: number): RGB {
  return { r:Math.round(a.r*(1-t)+b.r*t), g:Math.round(a.g*(1-t)+b.g*t), b:Math.round(a.b*(1-t)+b.b*t) }
}
function rgba(c: RGB, a=1) { return `rgba(${c.r},${c.g},${c.b},${a})` }
function darken(c: RGB, f: number): RGB { return { r:Math.round(c.r*f), g:Math.round(c.g*f), b:Math.round(c.b*f) } }
function lighten(c: RGB, f: number): RGB { return { r:Math.min(255,Math.round(c.r+(255-c.r)*f)), g:Math.min(255,Math.round(c.g+(255-c.g)*f)), b:Math.min(255,Math.round(c.b+(255-c.b)*f)) } }
function complementary(c: RGB): RGB { return { r:255-c.r, g:255-c.g, b:255-c.b } }

async function analyzeImage(src: string): Promise<ColorProfile> {
  return new Promise(resolve => {
    const fallback: ColorProfile = {
      primary:{r:30,g:30,b:60}, secondary:{r:60,g:20,b:80}, accent:{r:120,g:80,b:255},
      isDark:true, isLight:false, isColorful:false, luminance:0.15
    }
    try {
      const img = new window.Image(); img.crossOrigin='anonymous'
      img.onerror = () => resolve(fallback)
      img.onload = () => {
        try {
          const SIZE=80
          const c=document.createElement('canvas'); c.width=SIZE; c.height=SIZE
          const x=c.getContext('2d')!
          x.drawImage(img,0,0,SIZE,SIZE)
          const data=x.getImageData(0,0,SIZE,SIZE).data
          const pixels: RGB[] = []
          // Sample 500 random pixels
          for (let i=0; i<500; i++) {
            const idx = Math.floor(Math.random()*SIZE*SIZE)*4
            const a=data[idx+3]; if(a<80) continue // skip transparent
            pixels.push({r:data[idx],g:data[idx+1],b:data[idx+2]})
          }
          if (pixels.length<10) { resolve(fallback); return }

          // Simple k-means, k=3, 12 iterations
          let centers: RGB[] = [
            pixels[Math.floor(pixels.length*0.1)],
            pixels[Math.floor(pixels.length*0.5)],
            pixels[Math.floor(pixels.length*0.9)],
          ]
          for (let iter=0; iter<12; iter++) {
            const buckets: RGB[][] = [[],[],[]]
            for (const p of pixels) {
              const d=[0,1,2].map(i=>dist(p,centers[i]))
              buckets[d.indexOf(Math.min(...d))].push(p)
            }
            centers = buckets.map((b,i) => {
              if(b.length===0) return centers[i]
              return { r:Math.round(b.reduce((s,p)=>s+p.r,0)/b.length), g:Math.round(b.reduce((s,p)=>s+p.g,0)/b.length), b:Math.round(b.reduce((s,p)=>s+p.b,0)/b.length) }
            })
          }
          // Sort by saturation desc → most vibrant = accent, by luminance → darkest = base
          const sorted = [...centers].sort((a,b)=>sat(b)-sat(a))
          const byLum  = [...centers].sort((a,b)=>lum(a)-lum(b))
          const avgLum = pixels.reduce((s,p)=>s+lum(p),0)/pixels.length
          const avgSat = pixels.reduce((s,p)=>s+sat(p),0)/pixels.length
          const profile: ColorProfile = {
            primary:   byLum[0],          // darkest
            secondary: byLum[1],          // mid
            accent:    sorted[0],         // most vibrant/saturated
            isDark:    avgLum < 0.35,
            isLight:   avgLum > 0.65,
            isColorful: avgSat > 0.30,
            luminance: avgLum,
          }
          resolve(profile)
        } catch { resolve(fallback) }
      }
      img.src = src
    } catch { resolve(fallback) }
  })
}

// ═══════════════════════════════════════════════════════════════════════════════
// STEP 4 — SMART FEATURE PARSER
// ═══════════════════════════════════════════════════════════════════════════════

interface ParsedFeatures { large: Array<{value:string;unit:string}>; small: string[] }

function parseFeatures(desc: string): ParsedFeatures {
  if (!desc.trim()) return { large:[], small:[] }
  const sep = desc.includes('·')?'·': desc.includes('|')?'|': desc.includes('-')&&!desc.match(/^\d/)? '-': ','
  const parts = desc.split(sep).map(s=>s.trim()).filter(Boolean)
  const large: Array<{value:string;unit:string}> = []
  const small: string[] = []
  const numRe = /^(\d+\.?\d*)\s*([а-яёА-ЯЁa-zA-Z%]+)$/

  for (const p of parts) {
    const m = p.match(numRe)
    if (m && large.length < 4) { large.push({value:m[1], unit:m[2]}); continue }
    // Also catch "1 yil", "3 kun" (number space word)
    const m2 = p.match(/^(\d+)\s+([а-яёА-ЯЁa-zA-Z]+)$/)
    if (m2 && large.length < 4) { large.push({value:m2[1], unit:m2[2]}); continue }
    if (small.length < 6) small.push(p)
  }
  return { large, small }
}

// ═══════════════════════════════════════════════════════════════════════════════
// STEP 2 — LAYOUT DETECTION
// ═══════════════════════════════════════════════════════════════════════════════

type Layout = 'hero' | 'split' | 'magazine' | 'minimal' | 'diagonal'

function detectLayout(desc: string, colors: ColorProfile, hasImage: boolean): Layout {
  const d = desc.toLowerCase()
  if (colors.isLight && !colors.isColorful) return 'minimal'
  if (d.match(/fashion|style|luxury|premium|parfum|atir|kiyim|dress|suit|elegance/)) return 'magazine'
  if (d.match(/tech|smart|pro|ultra|magsafe|gaming|phone|komputer|laptop|wireless|bluetooth/)) return 'split'
  if (colors.isColorful && !colors.isDark) return 'diagonal'
  return 'hero'
}

// ═══════════════════════════════════════════════════════════════════════════════
// STEP 3 — BACKGROUND SYSTEM
// ═══════════════════════════════════════════════════════════════════════════════

function drawBackground(ctx: CanvasRenderingContext2D, W: number, H: number,
  colors: ColorProfile, layout: Layout, platformAccent: RGB) {

  const p = colors.primary, s = colors.secondary, a = colors.accent

  // Choose background palette based on product character
  const bgBase  = colors.isLight ? {r:8,g:8,b:18} : darken(p, 0.15)
  const bgMid   = colors.isLight ? darken(a,0.35) : mix(p,a,0.35)
  const bgEdge  = colors.isColorful ? mix(a,s,0.4) : mix(a,platformAccent,0.5)

  if (layout === 'split') {
    // LEFT: near-black panel
    ctx.fillStyle = '#08080E'
    ctx.fillRect(0,0,W/2,H)
    // RIGHT: rich gradient
    const rg = ctx.createLinearGradient(W/2,0,W,H)
    rg.addColorStop(0, rgba(bgBase,1))
    rg.addColorStop(0.5, rgba(bgMid,1))
    rg.addColorStop(1, rgba(bgEdge,0.9))
    ctx.fillStyle=rg; ctx.fillRect(W/2,0,W/2,H)
    // Diagonal separator
    ctx.save(); ctx.strokeStyle=rgba(a,0.4); ctx.lineWidth=2
    ctx.beginPath(); ctx.moveTo(W*0.48,0); ctx.lineTo(W*0.52,H); ctx.stroke(); ctx.restore()

  } else if (layout === 'magazine') {
    // Full dark base — product image will be placed as background layer later
    const mg = ctx.createLinearGradient(0,0,W,H)
    mg.addColorStop(0, rgba(bgBase,1)); mg.addColorStop(1, rgba(mix(bgBase,a,0.2),1))
    ctx.fillStyle=mg; ctx.fillRect(0,0,W,H)

  } else if (layout === 'minimal') {
    // Light background derived from product accent
    const lightBg = lighten(a, 0.90)
    const mg = ctx.createLinearGradient(0,0,W,H)
    mg.addColorStop(0,'#F8F8FA'); mg.addColorStop(1, rgba(lightBg,0.4))
    ctx.fillStyle=mg; ctx.fillRect(0,0,W,H)

  } else if (layout === 'diagonal') {
    // Top-right triangle: product colour
    ctx.fillStyle = rgba(mix(a,{r:0,g:0,b:0},0.2),1); ctx.fillRect(0,0,W,H)
    ctx.save(); ctx.fillStyle = rgba(bgBase,1)
    ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(W*0.55,0); ctx.lineTo(0,H); ctx.closePath(); ctx.fill()
    ctx.restore()

  } else {
    // HERO — radial bloom gradient
    const hg = ctx.createLinearGradient(0,0,W,H)
    hg.addColorStop(0, rgba(bgBase,1)); hg.addColorStop(0.5, rgba(bgMid,0.95)); hg.addColorStop(1, rgba(bgEdge,0.85))
    ctx.fillStyle=hg; ctx.fillRect(0,0,W,H)
  }

  // ── Radial bloom top-right (all layouts) ─────────────────────────────────
  if (layout !== 'minimal') {
    const bx=W*0.80, by=H*0.20
    const bl=ctx.createRadialGradient(bx,by,0,bx,by,Math.max(W,H)*0.65)
    bl.addColorStop(0, rgba(bgEdge,0.65)); bl.addColorStop(0.4,rgba(a,0.25)); bl.addColorStop(1,rgba(a,0))
    ctx.fillStyle=bl; ctx.fillRect(0,0,W,H)
    // Secondary bloom bottom-left
    const bl2=ctx.createRadialGradient(W*0.15,H*0.85,0,W*0.15,H*0.85,Math.max(W,H)*0.5)
    bl2.addColorStop(0,rgba(a,0.35)); bl2.addColorStop(1,rgba(a,0))
    ctx.fillStyle=bl2; ctx.fillRect(0,0,W,H)
  }

  // ── Bokeh orbs in secondary product colour ────────────────────────────────
  if (layout !== 'minimal') {
    const orbs = [
      {cx:0.80,cy:0.14,r:0.09,op:0.28},{cx:0.68,cy:0.30,r:0.055,op:0.18},
      {cx:0.93,cy:0.42,r:0.04,op:0.14},{cx:0.10,cy:0.70,r:0.07,op:0.18},
      {cx:0.28,cy:0.88,r:0.05,op:0.14},{cx:0.58,cy:0.90,r:0.08,op:0.15},
      {cx:0.04,cy:0.28,r:0.05,op:0.12},{cx:0.44,cy:0.06,r:0.06,op:0.14},
    ]
    orbs.forEach(({cx,cy,r,op})=>{
      const ox=W*cx,oy=H*cy,or=Math.min(W,H)*r
      const og=ctx.createRadialGradient(ox,oy,0,ox,oy,or)
      og.addColorStop(0,rgba(s,op)); og.addColorStop(0.5,rgba(a,op*0.5)); og.addColorStop(1,'rgba(0,0,0,0)')
      ctx.fillStyle=og; ctx.beginPath(); ctx.arc(ox,oy,or,0,Math.PI*2); ctx.fill()
    })
  }

  // ── Geometric accent lines in product accent colour ────────────────────────
  if (layout !== 'minimal' && layout !== 'magazine') {
    ctx.save(); ctx.strokeStyle=rgba(a,0.14); ctx.lineWidth=1.2
    ;[[W*0.56,H*0.04,W*0.88,H*0.36],[W*0.74,0,W*0.96,H*0.22],[W*0.88,0,W,H*0.19],
      [0,H*0.62,W*0.20,H*0.90],[0,H*0.80,W*0.14,H]].forEach(([x1,y1,x2,y2])=>{
      ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke()
    })
    ;[{cx:W*0.84,cy:H*0.20,r:W*0.13},{cx:W*0.84,cy:H*0.20,r:W*0.24}].forEach(({cx,cy,r})=>{
      ctx.strokeStyle=rgba(a,0.08); ctx.beginPath(); ctx.arc(cx,cy,r,0,Math.PI*2); ctx.stroke()
    }); ctx.restore()
  }

  // ── Platform accent light ray ──────────────────────────────────────────────
  if (layout !== 'minimal') {
    ctx.save(); ctx.globalAlpha=0.10; ctx.globalCompositeOperation='lighter'
    const ray=ctx.createLinearGradient(W,0,W*0.18,H*0.82)
    ray.addColorStop(0,hex(platformAccent)); ray.addColorStop(1,'transparent')
    ctx.fillStyle=ray
    ctx.beginPath(); ctx.moveTo(W,0); ctx.lineTo(W*0.12,H*0.88); ctx.lineTo(W,H*0.48); ctx.closePath(); ctx.fill()
    ctx.restore()
  }

  // ── Bottom text legibility fade ───────────────────────────────────────────
  const fadeStart = layout==='magazine' ? H*0.40 : H*0.58
  const fade=ctx.createLinearGradient(0,fadeStart,0,H)
  fade.addColorStop(0,'rgba(0,0,0,0)'); fade.addColorStop(1,layout==='minimal'?'rgba(0,0,0,0.45)':'rgba(0,0,0,0.80)')
  ctx.fillStyle=fade; ctx.fillRect(0,0,W,H)

  // ── Vignette ──────────────────────────────────────────────────────────────
  const vig=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*0.28,W/2,H/2,Math.max(W,H)*0.78)
  vig.addColorStop(0,'rgba(0,0,0,0)'); vig.addColorStop(1,layout==='minimal'?'rgba(0,0,0,0.12)':'rgba(0,0,0,0.50)')
  ctx.fillStyle=vig; ctx.fillRect(0,0,W,H)
}

// ═══════════════════════════════════════════════════════════════════════════════
// STEP 5 — TYPOGRAPHY HELPERS
// ═══════════════════════════════════════════════════════════════════════════════

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const words=text.split(' '), lines: string[]=[]
  let cur=''
  for (const w of words) {
    const t=cur?cur+' '+w:w
    if(ctx.measureText(t).width>maxW&&cur){lines.push(cur);cur=w}else cur=t
  }
  if(cur)lines.push(cur); return lines
}

function contrastColor(bg: RGB): string {
  return lum(bg)>0.5 ? '#0A0A0A' : '#FFFFFF'
}

// ── Canvas utility ──────────────────────────────────────────────────────────
function rrect(ctx: CanvasRenderingContext2D, x:number,y:number,w:number,h:number,r:number){
  ctx.beginPath(); ctx.moveTo(x+r,y)
  ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r)
  ctx.arcTo(x,y+h,x,y,r);     ctx.arcTo(x,y,x+w,y,r); ctx.closePath()
}
function sparkle(ctx: CanvasRenderingContext2D,cx:number,cy:number,r:number,c:string,a:number){
  ctx.save(); ctx.globalAlpha=a; ctx.fillStyle=c; ctx.translate(cx,cy)
  for(let i=0;i<4;i++){ctx.save();ctx.rotate(i*Math.PI/2);ctx.beginPath();ctx.moveTo(0,-r);ctx.quadraticCurveTo(r*.18,-r*.18,0,0);ctx.quadraticCurveTo(-r*.18,-r*.18,0,-r);ctx.fill();ctx.restore()}
  ctx.restore()
}
async function loadImg(src:string): Promise<HTMLImageElement>{
  return new Promise((res,rej)=>{
    const i=new window.Image()
    if (!src.startsWith('data:')) i.crossOrigin='anonymous'
    i.onload = () => res(i)
    i.onerror = rej
    i.src = src
  })
}

// ═══════════════════════════════════════════════════════════════════════════════
// STEP 6 — PLATFORM ACCENT LAYER
// ═══════════════════════════════════════════════════════════════════════════════

function drawPlatformLayer(ctx: CanvasRenderingContext2D, W:number, H:number,
  tmpl: Template, S:number, badgeY:number): {badgeW:number; badgeH:number; bx:number; by:number} {

  const accent = hexToRgb(tmpl.accent)

  // Top bar
  const barH=Math.round(6*S)
  const tg=ctx.createLinearGradient(0,0,W,0)
  tg.addColorStop(0,'rgba(0,0,0,0)'); tg.addColorStop(0.25,tmpl.accent)
  tg.addColorStop(0.75,tmpl.accent); tg.addColorStop(1,'rgba(0,0,0,0)')
  ctx.fillStyle=tg; ctx.fillRect(0,0,W,barH)

  // Platform badge top-left
  const bFsz=Math.round(20*S)
  ctx.font=`900 ${bFsz}px "Arial Black",Arial,sans-serif`
  const badgeH=Math.round(52*S)
  const badgeW=ctx.measureText(tmpl.name.toUpperCase()).width+54*S
  const bx=26*S, by=22*S, br=badgeH/2
  ctx.save()
  ctx.shadowColor=rgba(accent,0.90); ctx.shadowBlur=22*S
  const bg=ctx.createLinearGradient(bx,by,bx+badgeW,by+badgeH)
  bg.addColorStop(0,tmpl.accent); bg.addColorStop(1,rgba(accent,0.70))
  ctx.fillStyle=bg; rrect(ctx,bx,by,badgeW,badgeH,br); ctx.fill(); ctx.restore()
  ctx.save(); ctx.fillStyle='#fff'; ctx.font=`900 ${bFsz}px "Arial Black",Arial,sans-serif`
  ctx.textAlign='center'; ctx.textBaseline='middle'
  ctx.fillText(tmpl.name.toUpperCase(),bx+badgeW/2,by+badgeH/2); ctx.restore()

  // Bottom bar with glow
  const botH=Math.round(8*S)
  const bg2=ctx.createLinearGradient(0,0,W,0)
  bg2.addColorStop(0,'rgba(0,0,0,0)'); bg2.addColorStop(0.2,tmpl.accent)
  bg2.addColorStop(0.8,tmpl.accent); bg2.addColorStop(1,'rgba(0,0,0,0)')
  ctx.save(); ctx.shadowColor=rgba(accent,0.95); ctx.shadowBlur=16*S
  ctx.fillStyle=bg2; ctx.fillRect(0,H-botH,W,botH); ctx.restore()

  // Sparkles in platform accent
  sparkle(ctx,W*0.87,H*0.10,17*S,tmpl.accent,0.65)
  sparkle(ctx,W*0.93,H*0.21,10*S,'#fff',0.40)
  sparkle(ctx,W*0.08,H*0.87,12*S,tmpl.accent,0.45)

  // Corner brackets
  const cl=52*S,cp=18*S,ct=Math.round(3*S)
  ctx.save(); ctx.strokeStyle=rgba(accent,0.60); ctx.lineWidth=ct; ctx.lineCap='round'
  ;[[cp,cp,1,1],[W-cp,cp,-1,1],[cp,H-cp,1,-1],[W-cp,H-cp,-1,-1]].forEach(([cx,cy,dx,dy])=>{
    ctx.beginPath(); ctx.moveTo(cx+dx*cl,cy); ctx.lineTo(cx,cy); ctx.lineTo(cx,cy+dy*cl); ctx.stroke()
  }); ctx.restore()

  return { badgeW, badgeH, bx, by }
}

// ═══════════════════════════════════════════════════════════════════════════════
// LAYOUT RENDERERS
// ═══════════════════════════════════════════════════════════════════════════════

interface CompositeOpts {
  tmpl: Template; productDataUrl: string|null
  productName: string; description: string; price: string
  colors: ColorProfile; layout: Layout
}

async function drawProductImage(ctx: CanvasRenderingContext2D, src: string,
  x:number,y:number,w:number,h:number, accentRgb:RGB, rounded=true, S=1) {
  const img=await loadImg(src)
  const scale=Math.min((w*0.96)/img.width,(h*0.96)/img.height)
  const pw=img.width*scale, ph=img.height*scale
  const px=x+(w-pw)/2, py=y+(h-ph)/2
  const ir=rounded?20*S:0
  // Accent glow
  ctx.save(); ctx.shadowColor=rgba(accentRgb,0.55); ctx.shadowBlur=75*S; ctx.shadowOffsetY=8*S
  if(rounded){rrect(ctx,px,py,pw,ph,ir)}else{ctx.beginPath();ctx.rect(px,py,pw,ph)}
  ctx.fillStyle='rgba(0,0,0,0.001)'; ctx.fill(); ctx.restore()
  // Draw with clip
  ctx.save(); if(rounded){rrect(ctx,px,py,pw,ph,ir)}else{ctx.beginPath();ctx.rect(px,py,pw,ph)} ctx.clip()
  ctx.drawImage(img,px,py,pw,ph); ctx.restore()
  // Drop shadow
  ctx.save(); ctx.shadowColor='rgba(0,0,0,0.75)'; ctx.shadowBlur=50*S; ctx.shadowOffsetY=24*S
  if(rounded){rrect(ctx,px+2*S,py+2*S,pw-4*S,ph-4*S,ir)}else{ctx.beginPath();ctx.rect(px+2,py+2,pw-4,ph-4)}
  ctx.fillStyle='rgba(0,0,0,0.001)'; ctx.fill(); ctx.restore()
  // Subtle ring
  if(rounded){ctx.save();ctx.strokeStyle='rgba(255,255,255,0.20)';ctx.lineWidth=2*S;rrect(ctx,px,py,pw,ph,ir);ctx.stroke();ctx.restore()}
}

function drawTitle(ctx: CanvasRenderingContext2D, text:string, x:number,y:number,
  maxW:number, fsz:number, colors:ColorProfile, layout:Layout): number {
  ctx.font=`900 ${fsz}px "Arial Black",Arial,sans-serif`
  const lines=wrapText(ctx,text.toUpperCase(),maxW)
  const lh=fsz*1.14
  const textColor = layout==='minimal' ? contrastColor({r:248,g:248,b:250}) : '#ffffff'
  ctx.save()
  if(layout!=='minimal'){
    const tg=ctx.createLinearGradient(0,y,0,y+fsz*2.2)
    tg.addColorStop(0,'#ffffff'); tg.addColorStop(1,rgba(colors.accent,0.80))
    ctx.fillStyle=tg
    ctx.shadowColor=rgba(colors.accent,0.60); ctx.shadowBlur=18
  } else {
    ctx.fillStyle=textColor
  }
  ctx.textAlign='left'; ctx.textBaseline='top'
  lines.slice(0,2).forEach((l,i)=>ctx.fillText(l,x,y+i*lh))
  ctx.restore()
  return y+lines.slice(0,2).length*lh
}

function drawLargeBadges(ctx: CanvasRenderingContext2D, badges: Array<{value:string;unit:string}>,
  startX:number, startY:number, size:number, accent:RGB, S:number): number {
  const gap=10*S; let cx=startX, maxY=startY
  badges.forEach(({value,unit})=>{
    const bg2=ctx.createRadialGradient(cx-size*0.2,startY+size/2-size*0.2,0,cx,startY+size/2,size/2)
    bg2.addColorStop(0,rgba(lighten(accent,0.15),0.95)); bg2.addColorStop(0.7,rgba(accent,0.80)); bg2.addColorStop(1,rgba(darken(accent,0.5),0.60))
    ctx.save(); ctx.fillStyle=bg2; ctx.shadowColor=rgba(accent,0.65); ctx.shadowBlur=22*S
    ctx.beginPath(); ctx.arc(cx+size/2,startY+size/2,size/2,0,Math.PI*2); ctx.fill()
    ctx.strokeStyle='rgba(255,255,255,0.35)'; ctx.lineWidth=2*S
    ctx.beginPath(); ctx.arc(cx+size/2,startY+size/2,size/2,0,Math.PI*2); ctx.stroke()
    ctx.restore()
    const vFsz=size*0.38
    ctx.save(); ctx.fillStyle='#fff'; ctx.textAlign='center'; ctx.textBaseline='alphabetic'
    ctx.font=`900 ${Math.round(vFsz)}px "Arial Black",Arial,sans-serif`
    ctx.shadowColor='rgba(0,0,0,0.3)'; ctx.shadowBlur=5*S
    ctx.fillText(value,cx+size/2,startY+size/2+vFsz*0.25)
    const uFsz=size*0.185
    ctx.font=`700 ${Math.round(uFsz)}px Arial,sans-serif`
    ctx.fillStyle='rgba(255,255,255,0.88)'; ctx.textBaseline='top'
    ctx.fillText(unit.toLowerCase(),cx+size/2,startY+size/2+vFsz*0.30)
    ctx.restore()
    maxY=Math.max(maxY,startY+size)
    cx+=size+gap
  })
  return maxY
}

function drawSmallBadges(ctx: CanvasRenderingContext2D, badges:string[],
  x:number,y:number,maxW:number,accent:RGB,layout:Layout,S:number): number {
  const fsz=Math.round(16*S), padX=13*S, padY=7*S, r=8*S, gap=8*S, rowH=fsz+padY*2
  ctx.font=`600 ${fsz}px Arial,sans-serif`
  let curX=x, curY=y
  const fillC = layout==='minimal' ? rgba(accent,0.12) : rgba(accent,0.20)
  const strokeC = layout==='minimal' ? rgba(accent,0.40) : rgba(accent,0.55)
  const textC  = layout==='minimal' ? rgba(darken(accent,0.3),1) : '#fff'
  badges.forEach(b=>{
    const label='✓  '+b, pw=ctx.measureText(label).width+padX*2
    if(curX+pw>x+maxW&&curX>x){curX=x;curY+=rowH+8*S}
    ctx.save(); ctx.fillStyle=fillC; ctx.strokeStyle=strokeC; ctx.lineWidth=1.2*S
    rrect(ctx,curX,curY,pw,rowH,r); ctx.fill(); ctx.stroke()
    ctx.fillStyle=textC; ctx.font=`600 ${fsz}px Arial,sans-serif`
    ctx.textAlign='left'; ctx.textBaseline='middle'; ctx.fillText(label,curX+padX,curY+rowH/2)
    ctx.restore(); curX+=pw+gap
  })
  return curY+rowH
}

function drawPriceBadge(ctx: CanvasRenderingContext2D, price:string, W:number,
  badgeY:number, badgeH:number, accent:RGB, platformAccent:string, S:number) {
  const pText=price.includes("so'm")||price.includes('$')||price.includes('₽')||price.includes('€')?price:`${price} so'm`
  const pFsz=Math.round(26*S)
  ctx.font=`900 ${pFsz}px "Arial Black",Arial,sans-serif`
  const pW=ctx.measureText(pText).width+44*S, pH=pFsz+22*S, pR=pH/2
  const px=W-pW-26*S, py=badgeY+(badgeH-pH)/2
  ctx.save(); ctx.shadowColor=rgba(accent,0.85); ctx.shadowBlur=20*S
  const pg=ctx.createLinearGradient(px,py,px+pW,py+pH)
  pg.addColorStop(0,'#fff'); pg.addColorStop(1,'rgba(240,240,240,0.96)')
  ctx.fillStyle=pg; rrect(ctx,px,py,pW,pH,pR); ctx.fill()
  ctx.fillStyle=platformAccent; ctx.textAlign='center'; ctx.textBaseline='middle'
  ctx.fillText(pText,px+pW/2,py+pH/2); ctx.restore()
}

// ── LAYOUT 1: Hero Center ─────────────────────────────────────────────────────
async function layoutHero(ctx: CanvasRenderingContext2D, opts: CompositeOpts, W:number, H:number, S:number) {
  const { productDataUrl, productName, description, price, colors, tmpl } = opts
  const { badgeW, badgeH, bx, by } = drawPlatformLayer(ctx,W,H,tmpl,S,0)
  const acc = hexToRgb(tmpl.accent)
  const { large, small } = parseFeatures(description)

  const hasLarge = large.length>0
  // Product zone: centred, 55% height
  const imgH = H*0.56, imgW = W*0.78
  const imgX = (W-imgW)/2, imgY = H*0.14
  if (productDataUrl) await drawProductImage(ctx,productDataUrl,imgX,imgY,imgW,imgH,colors.accent,true,S)
  else {
    ctx.save(); ctx.strokeStyle=rgba(colors.accent,0.35); ctx.lineWidth=2*S; ctx.setLineDash([12*S,8*S])
    rrect(ctx,imgX+16*S,imgY+16*S,imgW-32*S,imgH-32*S,14*S); ctx.stroke(); ctx.restore()
  }

  // Title above product (if short) or below
  const tX=30*S, tMaxW=W-tX*2
  const tFsz=Math.round((productName.length>20?44:54)*S)
  const tY = H*0.76
  const afterTitle = drawTitle(ctx,productName,tX,tY,tMaxW,tFsz,colors,'hero')

  // Large badges in arc below product
  if (hasLarge) {
    const badgeSz=Math.round(90*S), totalW=large.length*(badgeSz+10*S)-10*S
    const bStartX=(W-totalW)/2, bY=afterTitle+12*S
    drawLargeBadges(ctx,large,bStartX,bY,badgeSz,colors.accent,S)
  } else if (small.length>0) {
    drawSmallBadges(ctx,small,tX,afterTitle+10*S,tMaxW,colors.accent,'hero',S)
  }
  if (price) drawPriceBadge(ctx,price,W,by,badgeH,acc,tmpl.accent,S)
}

// ── LAYOUT 2: Split Screen ────────────────────────────────────────────────────
async function layoutSplit(ctx: CanvasRenderingContext2D, opts: CompositeOpts, W:number, H:number, S:number) {
  const { productDataUrl, productName, description, price, colors, tmpl } = opts
  const { badgeW, badgeH, bx, by } = drawPlatformLayer(ctx,W,H,tmpl,S,0)
  const acc = hexToRgb(tmpl.accent)
  const { large, small } = parseFeatures(description)

  // Product: right half
  const imgX=W*0.47, imgY=H*0.08, imgW=W*0.50, imgH=H*0.84
  if (productDataUrl) await drawProductImage(ctx,productDataUrl,imgX,imgY,imgW,imgH,colors.accent,false,S)

  // Text: left half
  const tX=34*S, tMaxW=W*0.44
  const tFsz=Math.round((productName.length>15?40:50)*S)
  let curY = H*0.18
  const afterTitle = drawTitle(ctx,productName,tX,curY,tMaxW,tFsz,colors,'split')
  curY=afterTitle+16*S

  if (large.length>0){
    const sz=Math.round(80*S)
    drawLargeBadges(ctx,large,tX,curY,sz,colors.accent,S); curY+=sz+16*S
  }
  if (small.length>0) curY=drawSmallBadges(ctx,small,tX,curY,tMaxW,colors.accent,'split',S)+8*S

  if (price) drawPriceBadge(ctx,price,W*0.46,by,badgeH,acc,tmpl.accent,S)
}

// ── LAYOUT 3: Magazine Style ──────────────────────────────────────────────────
async function layoutMagazine(ctx: CanvasRenderingContext2D, opts: CompositeOpts, W:number, H:number, S:number) {
  const { productDataUrl, productName, description, price, colors, tmpl } = opts
  const { badgeH, by } = drawPlatformLayer(ctx,W,H,tmpl,S,0)
  const acc = hexToRgb(tmpl.accent)
  const { large, small } = parseFeatures(description)

  // Full-bleed product image as background
  if (productDataUrl) {
    const img=await loadImg(productDataUrl)
      ctx.save(); ctx.globalAlpha=0.35
      const scale=Math.max(W/img.width,H/img.height)
      const sw=img.width*scale, sh=img.height*scale
      ctx.drawImage(img,(W-sw)/2,(H-sh)/2,sw,sh)
      ctx.restore()
      // Darker overlay for text area
      const ov=ctx.createLinearGradient(0,H*0.38,0,H)
      ov.addColorStop(0,'rgba(0,0,0,0)'); ov.addColorStop(1,'rgba(0,0,0,0.90)')
      ctx.fillStyle=ov; ctx.fillRect(0,0,W,H)
      // Larger centred product image foreground
      await drawProductImage(ctx,productDataUrl,W*0.12,H*0.06,W*0.76,H*0.60,colors.accent,true,S)
    }

  // Letterbox bars
  const lbH=Math.round(28*S)
  ctx.fillStyle='rgba(0,0,0,0.70)'; ctx.fillRect(0,0,W,lbH); ctx.fillRect(0,H-lbH,W,lbH)

  // Bottom text block
  const tX=30*S, tMaxW=W-tX*2
  const tFsz=Math.round((productName.length>18?42:52)*S)
  const tY=H*0.65
  const afterTitle=drawTitle(ctx,productName,tX,tY,tMaxW,tFsz,colors,'magazine')

  // Large badges in a row (the hero numbers)
  if (large.length>0){
    const sz=Math.round(85*S), totalW=large.length*(sz+10*S)-10*S
    drawLargeBadges(ctx,large,(W-totalW)/2,afterTitle+8*S,sz,colors.accent,S)
  } else if (small.length>0){
    drawSmallBadges(ctx,small,tX,afterTitle+8*S,tMaxW,colors.accent,'magazine',S)
  }
  if (price) drawPriceBadge(ctx,price,W,by,badgeH,acc,tmpl.accent,S)
}

// ── LAYOUT 4: Minimal Clean ───────────────────────────────────────────────────
async function layoutMinimal(ctx: CanvasRenderingContext2D, opts: CompositeOpts, W:number, H:number, S:number) {
  const { productDataUrl, productName, description, price, colors, tmpl } = opts
  const { badgeH, by } = drawPlatformLayer(ctx,W,H,tmpl,S,0)
  const acc = hexToRgb(tmpl.accent)
  const { large, small } = parseFeatures(description)

  // Product centred with long shadow
  const imgH=H*0.56, imgW=W*0.76
  const imgX=(W-imgW)/2, imgY=H*0.14
  if (productDataUrl) {
    // Long shadow
    ctx.save(); ctx.shadowColor=rgba(colors.accent,0.18); ctx.shadowBlur=100*S; ctx.shadowOffsetX=20*S; ctx.shadowOffsetY=60*S
    const img=await loadImg(productDataUrl)
    const scale=Math.min(imgW/img.width,imgH/img.height)*0.90
    const pw=img.width*scale, ph=img.height*scale
    const px=imgX+(imgW-pw)/2, py=imgY+(imgH-ph)/2
    ctx.drawImage(img,px,py,pw,ph); ctx.restore()
    await drawProductImage(ctx,productDataUrl,imgX,imgY,imgW,imgH,colors.accent,false,S)
  }

  const tX=36*S, tMaxW=W-tX*2
  const tFsz=Math.round((productName.length>20?38:46)*S)
  const tY=H*0.76
  const afterTitle=drawTitle(ctx,productName,tX,tY,tMaxW,tFsz,colors,'minimal')
  if (small.length>0) drawSmallBadges(ctx,small,tX,afterTitle+10*S,tMaxW,colors.accent,'minimal',S)
  if (large.length>0){
    const sz=Math.round(70*S)
    drawLargeBadges(ctx,large,tX,afterTitle+(small.length?36:10)*S,sz,colors.accent,S)
  }
  if (price) drawPriceBadge(ctx,price,W,by,badgeH,acc,tmpl.accent,S)
}

// ── LAYOUT 5: Dynamic Diagonal ────────────────────────────────────────────────
async function layoutDiagonal(ctx: CanvasRenderingContext2D, opts: CompositeOpts, W:number, H:number, S:number) {
  const { productDataUrl, productName, description, price, colors, tmpl } = opts
  const { badgeH, by } = drawPlatformLayer(ctx,W,H,tmpl,S,0)
  const acc = hexToRgb(tmpl.accent)
  const { large, small } = parseFeatures(description)

  // Product spans both halves, centred
  const imgH=H*0.58, imgW=W*0.72
  const imgX=(W-imgW)/2, imgY=H*0.12
  if (productDataUrl) await drawProductImage(ctx,productDataUrl,imgX,imgY,imgW,imgH,colors.accent,true,S)

  // Diagonal divider line
  ctx.save(); ctx.strokeStyle=rgba(colors.accent,0.55); ctx.lineWidth=2.5*S
  ctx.setLineDash([20*S,12*S]); ctx.beginPath(); ctx.moveTo(0,H*0.75); ctx.lineTo(W,H*0.65); ctx.stroke(); ctx.restore()

  // Text on dark half (bottom)
  const tX=30*S, tMaxW=W-tX*2
  const tFsz=Math.round((productName.length>18?40:50)*S)
  const tY=H*0.75
  const afterTitle=drawTitle(ctx,productName,tX,tY,tMaxW,tFsz,colors,'diagonal')

  if (large.length>0){
    const sz=Math.round(80*S), totalW=large.length*(sz+10*S)-10*S
    drawLargeBadges(ctx,large,(W-totalW)/2,afterTitle+8*S,sz,colors.accent,S)
  } else if (small.length>0){
    drawSmallBadges(ctx,small,tX,afterTitle+8*S,tMaxW,colors.accent,'diagonal',S)
  }
  if (price) drawPriceBadge(ctx,price,W,by,badgeH,acc,tmpl.accent,S)
}

// ═══════════════════════════════════════════════════════════════════════════════
// STEP 7 — MAIN COMPOSITOR
// ═══════════════════════════════════════════════════════════════════════════════

async function compositeImage(opts: {
  tmpl: Template; productDataUrl: string|null
  productName: string; description: string; price: string
}): Promise<string> {
  const { tmpl, productDataUrl, productName, description, price } = opts
  const { canvasW: W, canvasH: H } = tmpl
  const S = W/1000

  // Analyze product colours
  const colors: ColorProfile = productDataUrl
    ? await analyzeImage(productDataUrl)
    : { primary:{r:20,g:20,b:40}, secondary:{r:40,g:20,b:70}, accent:hexToRgb(tmpl.accent),
        isDark:true, isLight:false, isColorful:false, luminance:0.15 }

  // Pick layout
  const layout = detectLayout(description, colors, !!productDataUrl)

  const canvas = document.createElement('canvas')
  canvas.width=W; canvas.height=H
  const ctx = canvas.getContext('2d')!

  // Draw background
  drawBackground(ctx, W, H, colors, layout, hexToRgb(tmpl.accent))

  // Dispatch to layout renderer
  const sharedOpts: CompositeOpts = { tmpl, productDataUrl, productName, description, price, colors, layout }

  switch (layout) {
    case 'split':    await layoutSplit(ctx, sharedOpts, W, H, S); break
    case 'magazine': await layoutMagazine(ctx, sharedOpts, W, H, S); break
    case 'minimal':  await layoutMinimal(ctx, sharedOpts, W, H, S); break
    case 'diagonal': await layoutDiagonal(ctx, sharedOpts, W, H, S); break
    default:         await layoutHero(ctx, sharedOpts, W, H, S)
  }

  // ── Step 7: final colour grade — slight saturation + contrast boost ───────
  try {
    const imageData = ctx.getImageData(0, 0, W, H)
    const d = imageData.data
    for (let i=0; i<d.length; i+=4) {
      // Contrast: compress toward 128 slightly then expand
      d[i]   = Math.min(255,Math.round(d[i]*1.06-8))
      d[i+1] = Math.min(255,Math.round(d[i+1]*1.06-8))
      d[i+2] = Math.min(255,Math.round(d[i+2]*1.06-8))
    }
    ctx.putImageData(imageData, 0, 0)
  } catch { /* cross-origin pixel read may fail — skip grade */ }

  return canvas.toDataURL('image/png', 0.95)
}

// ── Mini preview ──────────────────────────────────────────────────────────────
function GradientPreview({ tmpl }: { tmpl: Template }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(()=>{
    const el=ref.current; if(!el)return
    const W=160,H=128; el.width=W; el.height=H
    const ctx=el.getContext('2d')!
    const acc=hexToRgb(tmpl.accent)
    const fakeTmpl={...tmpl,canvasW:W,canvasH:H}
    const colors: ColorProfile={ primary:{r:20,g:20,b:40}, secondary:acc, accent:acc,
      isDark:true, isLight:false, isColorful:false, luminance:0.15 }
    drawBackground(ctx,W,H,colors,'hero',acc)
    // Mini platform bar
    ctx.fillStyle=tmpl.accent; ctx.fillRect(0,0,W,3)
    ctx.fillRect(0,H-3,W,3)
  },[tmpl])
  return <canvas ref={ref} className="w-full h-full" />
}

// ── Component ────────────────────────────────────────────────────────────────

type Stage = 'idle' | 'removing-bg' | 'compositing' | 'done' | 'error'

export default function InfografikaPage() {
  const router = useRouter()
  const fileRef = useRef<HTMLInputElement>(null)

  const [tmplId, setTmplId]       = useState('uzum')
  const [productName, setName]    = useState('')
  const [description, setDesc]    = useState('')
  const [price, setPrice]         = useState('')
  const [rawImage, setRawImage]   = useState<string | null>(null)
  const [fileName, setFileName]   = useState<string | null>(null)
  const [isDrag, setIsDrag]       = useState(false)
  const [removeBg, setRemoveBg]   = useState(true)
  const [stage, setStage]         = useState<Stage>('idle')
  const [result, setResult]       = useState<string | null>(null)
  const [error, setError]         = useState('')
  const [status, setStatus]       = useState('')
  const [layoutUsed, setLayoutUsed] = useState<Layout|null>(null)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) router.replace('/login')
    })
  }, [router])

  function handleFile(file: File) {
    if (!file.type.startsWith('image/')) return
    setFileName(file.name)
    const r = new FileReader()
    r.onload = e => setRawImage(e.target?.result as string)
    r.readAsDataURL(file)
  }
  function onFileChange(e: React.ChangeEvent<HTMLInputElement>) { const f=e.target.files?.[0]; if(f)handleFile(f) }
  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault(); setIsDrag(false)
    const f=e.dataTransfer.files?.[0]; if(f)handleFile(f)
  }, [])

  async function handleGenerate() {
    if (!productName.trim()) return
    setStage('removing-bg'); setResult(null); setError(''); setLayoutUsed(null)
    const tmpl = templates.find(t=>t.id===tmplId)!
    let productDataUrl = rawImage

    if (rawImage && removeBg) {
      setStatus('Rasm fonini olib tashlash...')
      try {
        const res=await fetch('/api/remove-bg',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({imageDataUrl:rawImage})})
        const data=await res.json()
        if(res.ok){ productDataUrl=data.dataUrl }
        else { setError(`Fon olib tashlashda xato — asl rasm ishlatilmoqda.`); await new Promise(r=>setTimeout(r,1200)); setError('') }
      } catch(e){ console.warn('remove.bg failed',e) }
    }

    setStage('compositing'); setStatus('Infografika yaratilmoqda...')
    try {
      // Detect layout for display purposes
      const tempColors: ColorProfile = { primary:{r:20,g:20,b:40}, secondary:{r:40,g:20,b:70},
        accent:hexToRgb(tmpl.accent), isDark:true, isLight:false, isColorful:false, luminance:0.15 }
      const layout = detectLayout(description.trim(), tempColors, !!productDataUrl)
      const dataUrl=await compositeImage({tmpl,productDataUrl,productName:productName.trim(),description:description.trim(),price:price.trim()})
      setResult(dataUrl); setLayoutUsed(layout); setStage('done'); setStatus('')
    } catch(e:unknown){
      setError(e instanceof Error?e.message:'Canvas xatosi')
      setStage('error'); setStatus('')
    }
  }

  function handleDownload() {
    if(!result)return
    const a=document.createElement('a'); a.href=result; a.download=`yelken-${tmplId}-${Date.now()}.png`; a.click()
  }

  const busy   = stage==='removing-bg'||stage==='compositing'
  const canGen = productName.trim().length>0 && !busy
  const active = templates.find(t=>t.id===tmplId)!

  const layoutLabels: Record<Layout,string> = {
    hero:'Hero Center', split:'Split Screen', magazine:'Magazine', minimal:'Minimal Clean', diagonal:'Dynamic Diagonal'
  }

  return (
    <div className="min-h-screen flex" style={{ background: '#03030a' }}>
      <aside className="hidden lg:flex w-64 flex-col border-r border-slate-800 bg-slate-950/90 flex-shrink-0">
        <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-800">
          <Link href="/" className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-400 flex items-center justify-center text-white font-bold text-sm">YA</div>
            <span className="text-white font-semibold tracking-wide">YELKEN.AI</span>
          </Link>
        </div>
        <nav className="flex-1 px-3 py-6 space-y-1">
          <p className="px-3 mb-3 text-xs font-semibold text-slate-500 uppercase tracking-widest">Menyu</p>
          <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-400 hover:text-white hover:bg-slate-800/60 transition-all">
            <span>▣</span> Dashboard
          </Link>
          <div className="pt-4">
            <p className="px-3 mb-3 text-xs font-semibold text-slate-500 uppercase tracking-widest">Xizmatlar</p>
            <Link href="/dashboard/infografika" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium bg-indigo-600/20 text-indigo-300 ring-1 ring-indigo-500/30">
              <span>🖼️</span> AI Infografika
            </Link>
            {['🎬 Video Reklama','✍️ Matn Yozish','🎙️ Ovoz Sintezi','🎨 Brend Kit','📊 Raqobat Tahlili'].map(s=>(
              <button key={s} disabled className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-600 cursor-not-allowed">{s}</button>
            ))}
          </div>
        </nav>
        <div className="px-3 py-4 border-t border-slate-800">
          <Link href="/dashboard" className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-slate-400 hover:text-white hover:bg-slate-800/60 transition">← Dashboardga qaytish</Link>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="text-slate-400 hover:text-white transition text-sm">← Orqaga</Link>
            <span className="text-slate-700">/</span>
            <div className="flex items-center gap-2"><span className="text-xl">🖼️</span><h1 className="text-white font-semibold">AI Infografika</h1></div>
          </div>
          <div className="flex items-center gap-3">
            {layoutUsed && <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300 ring-1 ring-slate-700">Layout: {layoutLabels[layoutUsed]}</span>}
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300 ring-1 ring-indigo-500/30">5 ta kredit qoldi</span>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white">Adaptiv Infografika</h2>
              <p className="text-slate-400 mt-1 text-sm">Mahsulot rangi va tavsifga qarab layout avtomatik tanlanadi — 5 xil dizayn</p>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <div className="space-y-5">

                {/* Platform */}
                <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
                  <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">1. Platforma</h3>
                  <div className="grid grid-cols-3 gap-2">
                    {templates.map(t=>(
                      <button key={t.id} onClick={()=>setTmplId(t.id)}
                        className={`relative flex flex-col items-start gap-2 rounded-xl border p-3 text-left transition-all ${tmplId===t.id?'border-indigo-500 bg-indigo-500/10 ring-1 ring-indigo-500/40':'border-slate-700 bg-slate-800/40 hover:border-slate-600'}`}>
                        {tmplId===t.id&&<span className="absolute top-1.5 right-1.5 h-4 w-4 rounded-full bg-indigo-500 text-white text-[9px] flex items-center justify-center">✓</span>}
                        <div className="h-8 w-8 rounded-lg flex items-center justify-center shadow-md flex-shrink-0" style={{background:t.bg}}>{t.logo}</div>
                        <div><p className="text-xs font-semibold text-white leading-tight">{t.name}</p><p className="text-[10px] text-slate-500 mt-0.5">{t.size}</p></div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Product info */}
                <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
                  <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest">2. Mahsulot ma'lumotlari</h3>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Nomi <span className="text-red-400">*</span></label>
                    <input type="text" value={productName} onChange={e=>setName(e.target.value)} placeholder="Qora charm sumka" maxLength={60}
                      className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white placeholder-slate-500 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition text-sm"/>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">
                      Xususiyatlar
                      <span className="ml-2 text-slate-500 font-normal text-xs">· bilan ajrating → raqamlar katta badge, so'zlar kichik pill</span>
                    </label>
                    <input type="text" value={description} onChange={e=>setDesc(e.target.value)}
                      placeholder="Premium sifat · 48ч · MagSafe · 1 yil kafolat · 150мл" maxLength={150}
                      className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white placeholder-slate-500 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition text-sm"/>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Narx <span className="text-slate-500">(ixtiyoriy)</span></label>
                    <input type="text" value={price} onChange={e=>setPrice(e.target.value)} placeholder="89 000 so'm" maxLength={30}
                      className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white placeholder-slate-500 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition text-sm"/>
                  </div>
                </div>

                {/* Layout hint */}
                <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2">Layout tanlash mantigi</p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {([['hero','Default — barcha mahsulotlar'],['split','Tech — phone, laptop, gadget'],['magazine','Fashion — atir, kiyim, luxury'],['minimal','Oq/açıq mahsulot'],['diagonal','Rangli, yorqin mahsulot']] as [Layout,string][]).map(([l,d])=>(
                      <div key={l} className="text-[11px] text-slate-400"><span className="text-indigo-400 font-medium">{layoutLabels[l]}:</span> {d}</div>
                    ))}
                  </div>
                </div>

                {/* Image upload */}
                <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest">3. Mahsulot rasmi</h3>
                    {rawImage&&(
                      <label className="flex items-center gap-2 cursor-pointer select-none">
                        <div onClick={()=>setRemoveBg(v=>!v)} className={`relative h-5 w-9 rounded-full transition-colors ${removeBg?'bg-indigo-600':'bg-slate-700'}`}>
                          <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform ${removeBg?'translate-x-4':'translate-x-0.5'}`}/>
                        </div>
                        <span className="text-xs text-slate-300">Fonni olib tashlash</span>
                        <span className="text-[10px] text-emerald-400 font-medium">bepul</span>
                      </label>
                    )}
                  </div>
                  <div onClick={()=>fileRef.current?.click()}
                    onDragOver={e=>{e.preventDefault();setIsDrag(true)}} onDragLeave={()=>setIsDrag(false)} onDrop={onDrop}
                    className={`flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-6 cursor-pointer transition-all ${isDrag?'border-indigo-400 bg-indigo-500/10':rawImage?'border-emerald-500/50 bg-emerald-500/5':'border-slate-700 bg-slate-800/30 hover:border-slate-500'}`}>
                    {rawImage?(
                      <div className="flex items-center gap-4 w-full">
                        <img src={rawImage} alt="" className="h-20 w-20 object-cover rounded-lg ring-2 ring-emerald-500/40 flex-shrink-0"/>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-emerald-400 font-medium">✓ Rasm yuklandi</p>
                          <p className="text-xs text-slate-500 mt-0.5 truncate">{fileName}</p>
                          <button onClick={e=>{e.stopPropagation();setRawImage(null);setFileName(null)}} className="mt-2 text-xs text-slate-400 hover:text-red-400 transition underline">O'chirish</button>
                        </div>
                      </div>
                    ):(
                      <><div className="h-12 w-12 rounded-2xl bg-slate-700/60 flex items-center justify-center text-2xl">📤</div>
                      <div className="text-center"><p className="text-sm text-slate-300 font-medium">Mahsulot rasmini yuklang</p><p className="text-xs text-slate-500 mt-1">PNG, JPG, WEBP · Sürükla yoki bosing</p></div></>
                    )}
                    <input ref={fileRef} type="file" accept="image/*" onChange={onFileChange} className="hidden"/>
                  </div>
                  {rawImage&&removeBg&&<p className="mt-2 text-xs text-slate-400 flex items-center gap-1.5"><span className="text-emerald-400">✓</span>remove.bg API rasm fonini avtomatik olib tashlaydi (50/oy bepul)</p>}
                </div>

                <button onClick={handleGenerate} disabled={!canGen}
                  className="w-full h-14 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold text-base transition-all shadow-xl shadow-indigo-500/20 flex items-center justify-center gap-3">
                  {busy?(<><span className="h-5 w-5 rounded-full border-2 border-white/30 border-t-white animate-spin"/>{status}</>):<>⚡ Infografika yaratish</>}
                </button>
              </div>

              {/* Preview */}
              <div className="flex flex-col gap-5">
                <div className="rounded-2xl border border-slate-800 bg-slate-900/60 overflow-hidden flex-1 flex flex-col">
                  <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
                    <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Natija</h3>
                    {stage==='done'&&(
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-emerald-400 font-medium">✓ Tayyor</span>
                        <span className="text-slate-700">·</span>
                        <span className="text-xs text-slate-400">{active.name} · {active.size}</span>
                        {layoutUsed&&<><span className="text-slate-700">·</span><span className="text-xs text-indigo-300">{layoutLabels[layoutUsed]}</span></>}
                      </div>
                    )}
                  </div>

                  <div className="flex-1 flex items-center justify-center p-6 min-h-[420px]">
                    {stage==='idle'&&(
                      <div className="flex flex-col items-center gap-4 text-center">
                        <div className="w-40 h-32 rounded-2xl shadow-2xl overflow-hidden border border-slate-700 relative">
                          <GradientPreview tmpl={active}/>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="h-8 w-8 rounded-lg flex items-center justify-center" style={{background:active.bg}}>{active.logo}</div>
                          </div>
                        </div>
                        <div><p className="text-slate-300 font-medium">{active.name} shabloni</p><p className="text-slate-500 text-sm mt-1">Layout tavsif va rasmdagi rangga qarab tanlanadi</p></div>
                      </div>
                    )}

                    {busy&&(
                      <div className="flex flex-col items-center gap-5 text-center">
                        <div className="relative h-20 w-20">
                          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 opacity-20 animate-ping"/>
                          <div className="relative h-20 w-20 rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center text-3xl animate-pulse">
                            {stage==='compositing'?'🎨':'✂️'}
                          </div>
                        </div>
                        <div><p className="text-white font-semibold">{status}</p><p className="text-slate-400 text-sm mt-1">{stage==='removing-bg'?'remove.bg API...':'Canvas chizilmoqda...'}</p></div>
                        <div className="w-48 h-1 rounded-full bg-slate-800 overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full animate-pulse" style={{width:stage==='compositing'?'90%':'45%'}}/>
                        </div>
                      </div>
                    )}

                    {stage==='error'&&(
                      <div className="flex flex-col items-center gap-4 text-center">
                        <div className="h-16 w-16 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-3xl">⚠️</div>
                        <div><p className="text-red-400 font-semibold">Xato yuz berdi</p><p className="text-slate-400 text-sm mt-1 max-w-xs">{error}</p></div>
                        <button onClick={()=>setStage('idle')} className="text-sm text-indigo-400 hover:text-indigo-300 underline">Qayta urinish</button>
                      </div>
                    )}

                    {stage==='done'&&result&&(
                      <div className="w-full cursor-zoom-in" onClick={()=>window.open(result,'_blank')}>
                        <div className="relative group">
                          <img src={result} alt="Infografika" className="w-full rounded-xl object-contain max-h-[480px] ring-1 ring-slate-700 shadow-2xl shadow-black/50"/>
                          <div className="absolute inset-0 rounded-xl bg-black/0 group-hover:bg-black/20 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                            <span className="text-white text-sm font-medium bg-black/60 rounded-lg px-3 py-2">🔍 To'liq o'lchamda</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {stage==='done'&&error&&<div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-300">{error}</div>}

                {stage==='done'&&result&&(
                  <div className="flex gap-3">
                    <button onClick={handleDownload} className="flex-1 h-12 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold text-sm transition shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2">⬇ PNG yuklab olish</button>
                    <button onClick={()=>{setStage('idle');setResult(null);setError('');setLayoutUsed(null)}} className="flex-1 h-12 rounded-xl border border-slate-700 bg-slate-800/60 hover:bg-slate-700/60 text-slate-200 font-medium text-sm transition flex items-center justify-center gap-2">🔄 Qayta yaratish</button>
                  </div>
                )}

                <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">Maslahatlar</p>
                  <ul className="space-y-2">
                    {["Raqamlarni · bilan ajrating: 48ч · 150мл · 0% → katta circular badge bo'ladi",
                      "Tech so'zlar (phone, magsafe, pro) → Split Screen layoutni faollashtiradi",
                      "Fashion/parfum so'zlari → Magazine layoutni faollashtiradi",
                      "Oq fonda mahsulot rasmi → eng toza natija, remove.bg yaxshilab olib tashlaydi"].map((tip,i)=>(
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-400"><span className="text-indigo-400 mt-0.5 flex-shrink-0">•</span>{tip}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
