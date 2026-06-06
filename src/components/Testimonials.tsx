'use client'
const reviews = [
  { name: 'Aziz Karimov', city: 'Toshkent', platform: 'Uzum', badge: 'Sotuv +40%', text: "YELKEN.AI dan oldin har bir infografika uchun dizaynerga 3 kun kutardim. Endi 30 soniyada o'zim yasayman. Sotuvim sezilarli oshdi!", init: 'A', color: '#7c3aed' },
  { name: 'Nilufar Yusupova', city: 'Samarqand', platform: 'Ozon', badge: 'Vaqt 10x tejaldi', text: "Matn yozish funksiyasi ajoyib! Mahsulot tavsiflarini o'zbek va rus tilida avtomatik yozib beradi. Ishim ancha osonlashdi.", init: 'N', color: '#2563eb' },
  { name: 'Jasur Toshmatov', city: 'Buxoro', platform: 'Wildberries', badge: 'CTR 4x oshdi', text: "Professional infografikalar bilan mahsulotlarim ko'proq bosilyapti. Raqobatchilardan ajralib turyapman.", init: 'J', color: '#059669' },
]

export default function Testimonials() {
  return (
    <section id="mijozlar" style={{ padding: '96px 24px', background: 'rgba(255,255,255,0.01)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div style={{ fontSize: 13, color: '#a78bfa', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12 }}>Mijozlar fikri</div>
            <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight: 700, letterSpacing: '-0.03em' }}>
              Ular{' '}
              <span style={{ background: 'linear-gradient(135deg, #a78bfa, #60a5fa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>allaqachon</span>
              {' '}sinagan
            </h2>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 40, fontWeight: 700, background: 'linear-gradient(135deg, #a78bfa, #60a5fa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>4.9/5</div>
            <div style={{ fontSize: 13, color: 'rgba(241,241,255,0.4)' }}>500+ sharhdan</div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {reviews.map((r, i) => (
            <div key={i} className="card-bg" style={{ padding: 24, borderLeft: `3px solid ${r.color}`, display: 'flex', flexDirection: 'column', gap: 14, transition: 'transform 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-4px)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: '#f59e0b', fontSize: 14, letterSpacing: 2 }}>★★★★★</span>
                <span style={{ fontSize: 11, padding: '3px 10px', borderRadius: 100, background: `${r.color}15`, color: r.color, fontWeight: 700 }}>{r.badge}</span>
              </div>
              <p style={{ fontSize: 14, color: 'rgba(241,241,255,0.6)', lineHeight: 1.7, flex: 1 }}>&quot;{r.text}&quot;</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingTop: 12, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ width: 34, height: 34, borderRadius: '50%', background: `linear-gradient(135deg, ${r.color}, ${r.color}88)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, color: 'white', flexShrink: 0 }}>{r.init}</div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{r.name}</div>
                  <div style={{ fontSize: 12, color: 'rgba(241,241,255,0.4)' }}>{r.platform} sotuvchisi · {r.city}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
