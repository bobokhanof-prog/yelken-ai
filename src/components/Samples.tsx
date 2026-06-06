'use client'
const samples = [
  { h: 200, grad: 'linear-gradient(135deg, #7c3aed, #2563eb)', label: 'Uzum · iPhone chexol' },
  { h: 260, grad: 'linear-gradient(135deg, #059669, #0891b2)', label: 'Ozon · Kiyim' },
  { h: 220, grad: 'linear-gradient(135deg, #dc2626, #f59e0b)', label: 'Wildberries · Aksesuar' },
  { h: 200, grad: 'linear-gradient(135deg, #7c3aed, #ec4899)', label: 'Instagram · Parfum' },
  { h: 240, grad: 'linear-gradient(135deg, #0284c7, #0891b2)', label: 'Telegram · Gadjet' },
  { h: 220, grad: 'linear-gradient(135deg, #9333ea, #7c3aed)', label: "Uzum · Kofta" },
  { h: 200, grad: 'linear-gradient(135deg, #f59e0b, #ef4444)', label: 'Ozon · Sport' },
  { h: 260, grad: 'linear-gradient(135deg, #10b981, #7c3aed)', label: 'WB · Elektronika' },
  { h: 220, grad: 'linear-gradient(135deg, #2563eb, #7c3aed)', label: 'Instagram · Sumka' },
]

export default function Samples() {
  return (
    <section id="namunalar" style={{ padding: '96px 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ marginBottom: 48 }}>
          <div style={{ fontSize: 13, color: '#a78bfa', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12 }}>Namunalar</div>
          <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight: 700, letterSpacing: '-0.03em' }}>
            Haqiqiy{' '}
            <span style={{ background: 'linear-gradient(135deg, #a78bfa, #60a5fa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>natijalar</span>
          </h2>
          <p style={{ fontSize: 15, color: 'rgba(241,241,255,0.45)', marginTop: 10 }}>Platformamiz foydalanuvchilari tomonidan yaratilgan infografikalar</p>
        </div>

        <div style={{ columns: 3, gap: 12, marginBottom: 40 }}>
          {samples.map((s, i) => (
            <div key={i} style={{ breakInside: 'avoid', marginBottom: 12, borderRadius: 12, overflow: 'hidden', position: 'relative', cursor: 'pointer', transition: 'transform 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.02)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}>
              <div style={{ height: s.h, background: s.grad, display: 'flex', alignItems: 'flex-end', padding: 12 }}>
                <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)', background: 'rgba(0,0,0,0.3)', padding: '3px 8px', borderRadius: 6, backdropFilter: 'blur(4px)' }}>{s.label}</span>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center' }}>
          <a href="/register" className="btn-primary">{"O'z rasmingizni sinab ko'ring →"}</a>
        </div>
      </div>
    </section>
  )
}
