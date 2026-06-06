'use client'
import { useState } from 'react'

const faqs = [
  { q: "YELKEN.AI dan qanday foydalanaman?", a: "Ro'yxatdan o'ting, mahsulot rasmini yuklang, platform tanlang va AI yaratadi. Hech qanday texnik bilim kerak emas." },
  { q: "Dasturlash bilimi kerakmi?", a: "Umuman kerak emas. YELKEN.AI ni har kim ishlatishi mumkin — faqat rasm yuklaysiz, qolganini AI qiladi." },
  { q: "Qanday to'lov usullari bor?", a: "Payme, Click va bank kartalari orqali to'lash mumkin. Oylik avtomatik to'lov yoki bir martalik to'lov tanlash mumkin." },
  { q: "Bepul sinab ko'rish mumkinmi?", a: "Ha! Ro'yxatdan o'tgandan keyin birinchi 5 ta infografika mutlaqo bepul. Kredit karta shart emas." },
  { q: "Yaratilgan kontent sifati qanday?", a: "Professional dizayner darajasida. HD formatda (1000×1000, 900×1200 piksel) yuklab olinadi va marketplace standartlariga to'liq mos keladi." },
  { q: "Obunani bekor qilish mumkinmi?", a: "Ha, istalgan vaqt bekor qilish mumkin. Hech qanday qo'shimcha to'lov yoki jarima yo'q." },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" style={{ padding: '96px 24px', background: 'rgba(255,255,255,0.01)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 64, alignItems: 'start' }}>
        <div>
          <div style={{ fontSize: 13, color: '#a78bfa', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12 }}>Yordam</div>
          <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: 700, letterSpacing: '-0.03em', marginBottom: 16 }}>{"Ko'p so'raladigan savollar"}</h2>
          <p style={{ fontSize: 15, color: 'rgba(241,241,255,0.45)', lineHeight: 1.65, marginBottom: 28 }}>Javob topa olmadingizmi? Telegram kanalimizda yordamlashishdan mamnunmiz.</p>
          <a href="https://t.me/yelkenai" className="btn-ghost" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>💬 Telegram orqali yordam</a>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {faqs.map((f, i) => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.02)', border: `1px solid ${open === i ? 'rgba(124,58,237,0.3)' : 'rgba(255,255,255,0.06)'}`, borderRadius: 12, overflow: 'hidden', transition: 'border-color 0.2s' }}>
              <button onClick={() => setOpen(open === i ? null : i)} style={{ width: '100%', padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'none', border: 'none', cursor: 'pointer', color: '#f1f1ff', textAlign: 'left', gap: 16 }}>
                <span style={{ fontSize: 15, fontWeight: 500 }}>{f.q}</span>
                <span style={{ width: 22, height: 22, borderRadius: 6, background: open === i ? 'rgba(124,58,237,0.2)' : 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, color: open === i ? '#a78bfa' : 'rgba(241,241,255,0.4)', flexShrink: 0, transition: 'all 0.2s', transform: open === i ? 'rotate(45deg)' : 'rotate(0)' }}>+</span>
              </button>
              {open === i && (
                <div style={{ padding: '0 20px 16px', fontSize: 14, color: 'rgba(241,241,255,0.55)', lineHeight: 1.7 }}>{f.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
