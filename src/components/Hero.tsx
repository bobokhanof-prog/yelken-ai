'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import InfographikaCard from './HeroCard'

const words = ['professional', 'tezkor', 'sifatli', 'arzon']

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setWordIndex(i => (i + 1) % words.length)
        setVisible(true)
      }, 400)
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  return (
    <section style={{ position: 'relative', minHeight: '92vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
      {/* Background orbs */}
      <div style={{ position: 'absolute', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)', top: -200, right: -100, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(37,99,235,0.08) 0%, transparent 70%)', bottom: -100, left: -100, pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '80px 24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center', width: '100%' }}>
        {/* LEFT */}
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.2)', borderRadius: 100, padding: '6px 14px', marginBottom: 28 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#34d399', animation: 'pulse 2s infinite', display: 'inline-block' }} />
            <span style={{ fontSize: 13, color: '#a78bfa', fontWeight: 600 }}>{"O'zbekiston #1 AI platforma"}</span>
          </div>

          <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: 20 }}>
            Mahsulotingizni<br />
            <span style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.4s', background: 'linear-gradient(135deg, #a78bfa, #60a5fa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{words[wordIndex]}</span><br />
            kontent bilan tanishtiring
          </h1>

          <p style={{ fontSize: 16, color: 'rgba(241,241,255,0.55)', lineHeight: 1.7, marginBottom: 32, maxWidth: 440 }}>
            Mahsulot rasmini yuklang — 30 soniyada professional infografika tayyor. Dizayner va maxsus bilim shart emas.
          </p>

          <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 24, flexWrap: 'wrap' }}>
            <Link href="/register" className="btn-primary">⚡ Hozir boshlash</Link>
            <Link href="#namunalar" className="btn-ghost">▶ Namuna ko'rish</Link>
          </div>

          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', marginBottom: 16 }}>
            {["✓ Bepul boshlash", "✓ Karta shart emas", "✓ 30 soniyada tayyor"].map(t => (
              <span key={t} style={{ fontSize: 13, color: 'rgba(241,241,255,0.4)' }}>{t}</span>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {['Uzum Market', 'Ozon.uz', 'Wildberries', 'Instagram', 'Telegram'].map(p => (
              <span key={p} style={{ fontSize: 12, padding: '5px 12px', borderRadius: 8, border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(241,241,255,0.45)', background: 'rgba(255,255,255,0.02)' }}>{p}</span>
            ))}
          </div>
        </div>

        {/* RIGHT - Abstract Bezak */}
        <div className="relative w-full h-full min-h-[400px]" style={{ overflow: "hidden" }}>

          {/* Gradient blobs */}
          <div className="absolute" style={{
            top: "-60px", right: "-60px", width: "260px", height: "260px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(124,58,237,0.25) 0%, transparent 70%)"
          }} />
          <div className="absolute" style={{
            bottom: "-80px", left: "-40px", width: "220px", height: "220px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(168,85,247,0.15) 0%, transparent 70%)"
          }} />
          <div className="absolute" style={{
            top: "50%", left: "10%", width: "140px", height: "140px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)"
          }} />

          {/* Floating rings */}
          <div className="absolute" style={{
            top: "30px", right: "80px", width: "80px", height: "80px",
            borderRadius: "50%", border: "1px solid rgba(139,92,246,0.25)"
          }} />
          <div className="absolute" style={{
            top: "20px", right: "70px", width: "100px", height: "100px",
            borderRadius: "50%", border: "1px solid rgba(139,92,246,0.12)"
          }} />
          <div className="absolute" style={{
            bottom: "40px", left: "60px", width: "60px", height: "60px",
            borderRadius: "50%", border: "1px solid rgba(168,85,247,0.2)"
          }} />

          {/* Diamond shapes */}
          <div className="absolute" style={{
            top: "60px", left: "40px", width: "18px", height: "18px",
            border: "1.5px solid rgba(139,92,246,0.5)", transform: "rotate(45deg)"
          }} />
          <div className="absolute" style={{
            bottom: "80px", right: "50px", width: "12px", height: "12px",
            border: "1.5px solid rgba(168,85,247,0.4)", transform: "rotate(45deg)"
          }} />

          {/* Dots */}
          <div className="absolute" style={{
            top: "140px", right: "30px", width: "8px", height: "8px",
            background: "rgba(139,92,246,0.5)", borderRadius: "50%"
          }} />
          <div className="absolute" style={{
            bottom: "120px", left: "30px", width: "6px", height: "6px",
            background: "rgba(168,85,247,0.4)", borderRadius: "50%"
          }} />
          <div className="absolute" style={{
            top: "80px", left: "120px", width: "4px", height: "4px",
            background: "rgba(139,92,246,0.6)", borderRadius: "50%"
          }} />

          {/* Vertical lines */}
          <div className="absolute" style={{
            top: 0, left: "50%", width: "1px", height: "80px",
            background: "linear-gradient(180deg, transparent, rgba(139,92,246,0.3), transparent)"
          }} />
          <div className="absolute" style={{
            bottom: 0, right: "35%", width: "1px", height: "60px",
            background: "linear-gradient(180deg, transparent, rgba(168,85,247,0.2), transparent)"
          }} />

        </div>
      </div>

      {/* Activity ticker */}
      <div style={{ position: 'absolute', bottom: 24, left: 0, right: 0, overflow: 'hidden' }}>
        <div style={{ display: 'flex', gap: 0, animation: 'scroll 20s linear infinite', width: 'max-content' }}>
          {[
            "🟢 Aziz · Toshkent — AI Infografika yaratdi · hozirgina",
            "🟢 Dilshod · Namangan — Video reklama yaratdi · 1 daqiqa",
            "🟢 Nilufar · Samarqand — Matn yozildi · 2 daqiqa",
            "🟢 Jasur · Buxoro — Pro tarifga o'tdi · 3 daqiqa",
            "🟢 Malika · Toshkent — Infografika yuklab oldi · 4 daqiqa",
          ].concat([
            "🟢 Aziz · Toshkent — AI Infografika yaratdi · hozirgina",
            "🟢 Dilshod · Namangan — Video reklama yaratdi · 1 daqiqa",
            "🟢 Nilufar · Samarqand — Matn yozildi · 2 daqiqa",
            "🟢 Jasur · Buxoro — Pro tarifga o'tdi · 3 daqiqa",
            "🟢 Malika · Toshkent — Infografika yuklab oldi · 4 daqiqa",
          ]).map((item, i) => (
            <span key={i} style={{ fontSize: 13, color: 'rgba(241,241,255,0.35)', padding: '0 32px', borderRight: '1px solid rgba(255,255,255,0.06)', whiteSpace: 'nowrap' }}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
