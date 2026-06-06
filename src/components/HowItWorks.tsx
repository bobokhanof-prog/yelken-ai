'use client'
const steps = [
  { num: '01', icon: '📤', title: 'Rasm yuklang', desc: "Mahsulot rasmini yuklang. JPG, PNG, WEBP formatlar qabul qilinadi. Minimal o'lcham 300×300 px.", chips: ['Drag & drop', '10MB gacha'] },
  { num: '02', icon: '🎨', title: 'Platform tanlang', desc: "Uzum, Ozon, Wildberries yoki boshqa platforma uchun format tanlang. O'lchamlar avtomatik mos keladi.", chips: ['6 platforma', 'HD format'] },
  { num: '03', icon: '⚡', title: 'AI yaratadi', desc: "Bir tugma bosing — AI 30 soniyada professional infografika tayyorlaydi. Siz faqat kutasiz.", chips: ['30 soniya', 'AI texnologiya'] },
  { num: '04', icon: '🚀', title: 'Yuklab oling', desc: "Tayyor infografikani HD formatda yuklab oling. Marketplace ga to'g'ridan-to'g'ri yuklashga tayyor.", chips: ['PNG · JPG', 'HD sifat'] },
]

export default function HowItWorks() {
  return (
    <section id="qanday" style={{ padding: '96px 24px', background: 'rgba(255,255,255,0.01)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div style={{ display: 'inline-block', fontSize: 12, padding: '5px 14px', borderRadius: 100, border: '1px solid rgba(124,58,237,0.3)', color: '#a78bfa', fontWeight: 600, marginBottom: 16 }}>Jarayon</div>
          <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight: 700, letterSpacing: '-0.03em' }}>
            4 qadam — natija{' '}
            <span style={{ background: 'linear-gradient(135deg, #a78bfa, #60a5fa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>tayyor</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, position: 'relative' }}>
          <div style={{ position: 'absolute', top: 36, left: '12%', right: '12%', height: 1, background: 'linear-gradient(90deg, #7c3aed, #2563eb)', zIndex: 0, opacity: 0.3 }} />

          {steps.map((s, i) => (
            <div key={i} className="card-bg" style={{ padding: 24, position: 'relative', zIndex: 1, transition: 'transform 0.2s, border-color 0.2s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)'; (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(124,58,237,0.3)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.08)' }}>
              <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(37,99,235,0.1))', border: '1px solid rgba(124,58,237,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, marginBottom: 16, position: 'relative' }}>
                {s.icon}
                <span style={{ position: 'absolute', top: -6, right: -6, width: 20, height: 20, borderRadius: '50%', background: 'linear-gradient(135deg, #7c3aed, #2563eb)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: 'white' }}>{i + 1}</span>
              </div>
              <div style={{ fontSize: 40, fontWeight: 700, color: 'rgba(255,255,255,0.04)', fontFamily: 'Space Grotesk, sans-serif', lineHeight: 1, marginBottom: 8 }}>{s.num}</div>
              <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 16, fontWeight: 600, marginBottom: 8 }}>{s.title}</h3>
              <p style={{ fontSize: 13, color: 'rgba(241,241,255,0.45)', lineHeight: 1.65, marginBottom: 14 }}>{s.desc}</p>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {s.chips.map(c => (
                  <span key={c} style={{ fontSize: 11, padding: '3px 9px', borderRadius: 6, border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(241,241,255,0.4)' }}>{c}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
