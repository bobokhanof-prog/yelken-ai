'use client'
import Link from 'next/link'

const services = [
  { icon: '🖼️', title: 'AI Infografika', desc: "Mahsulot rasmini yuklang — AI professional infografika yaratadi. Uzum, Ozon, Wildberries formatlarida.", badge: 'Eng mashhur', badgeColor: '#7c3aed', featured: true },
  { icon: '🎬', title: 'Video Reklama', desc: "Rasmdan qisqa video reklamalar yarating. Instagram, TikTok va marketplace uchun tayyor formatlar.", badge: 'Yangi', badgeColor: '#2563eb' },
  { icon: '✍️', title: 'Matn Yozish', desc: "Mahsulot tavsifi va reklama matni — O'zbek va rus tilida, SEO optimallashtirilgan.", badge: 'Beta', badgeColor: '#059669' },
  { icon: '🎙️', title: 'Ovoz Sintezi', desc: "Matndan tabiiy ovoz yarating. Reklama va taqdimotlar uchun professional diktor ovozi.", badge: 'Tez kunda', badgeColor: '#d97706' },
  { icon: '🎨', title: 'Brend Kit', desc: "Logotip, rang sxemasi va brend uslubingizni bir joyda saqlang.", badge: 'Pro', badgeColor: '#7c3aed' },
]

export default function Services() {
  return (
    <section id="xizmatlar" style={{ padding: '96px 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ marginBottom: 48 }}>
          <div style={{ fontSize: 13, color: '#a78bfa', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 20, height: 1.5, background: '#a78bfa', display: 'inline-block' }} />
            Xizmatlar
          </div>
          <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.15 }}>
            Bir platforma —<br /><span style={{ background: 'linear-gradient(135deg, #a78bfa, #60a5fa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>cheksiz imkoniyat</span>
          </h2>
        </div>

        {/* Bento grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr', gridTemplateRows: 'auto auto', gap: 12 }}>
          {/* Big featured card */}
          <div className="card-bg" style={{ gridRow: 'span 2', padding: 32, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 320, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, #7c3aed, #2563eb)' }} />
            <div>
              <div style={{ display: 'inline-block', fontSize: 11, padding: '3px 10px', borderRadius: 100, background: 'rgba(124,58,237,0.15)', color: '#a78bfa', fontWeight: 700, marginBottom: 16 }}>Eng mashhur</div>
              <div style={{ fontSize: 36, marginBottom: 12 }}>🖼️</div>
              <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 22, fontWeight: 700, marginBottom: 10 }}>AI Infografika</h3>
              <p style={{ fontSize: 14, color: 'rgba(241,241,255,0.5)', lineHeight: 1.65, marginBottom: 24 }}>Mahsulot rasmini yuklang — AI professional infografika yaratadi. Uzum, Ozon, Wildberries va Instagram uchun tayyor formatlar.</p>
            </div>
            <div style={{ background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.15)', borderRadius: 12, padding: 16, marginBottom: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 40, height: 40, borderRadius: 8, background: 'linear-gradient(135deg, #FF6B00, #f59e0b)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>📱</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>iPhone chexol · Uzum</div>
                  <div style={{ fontSize: 11, color: 'rgba(241,241,255,0.4)' }}>1000×1000 · HD · PNG</div>
                </div>
                <div style={{ marginLeft: 'auto', fontSize: 11, padding: '3px 8px', borderRadius: 6, background: 'rgba(52,211,153,0.1)', color: '#34d399', fontWeight: 600 }}>✓ Tayyor</div>
              </div>
            </div>
            <Link href="/dashboard/infografika" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Boshlash →</Link>
          </div>

          {/* Small cards */}
          {services.slice(1).map((s, i) => (
            <div key={i} className="card-bg" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span style={{ fontSize: 28 }}>{s.icon}</span>
                <span style={{ fontSize: 11, padding: '3px 10px', borderRadius: 100, background: `${s.badgeColor}18`, color: s.badgeColor, fontWeight: 700 }}>{s.badge}</span>
              </div>
              <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 16, fontWeight: 600 }}>{s.title}</h3>
              <p style={{ fontSize: 13, color: 'rgba(241,241,255,0.45)', lineHeight: 1.6, flex: 1 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
