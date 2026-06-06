'use client'
import Link from 'next/link'

const plans = [
  {
    name: 'Starter', price: '29 000', hot: false,
    desc: 'Endigina boshlayotganlar uchun',
    btn: 'Boshlash', btnHref: '/register',
    feats: ["20 ta infografika / oy", "10 ta shablon", "PNG yuklab olish", "Asosiy qo'llab-quvvatlash"],
    no: ['Video yaratish', 'Matn yozish', 'Raqobat tahlili'],
  },
  {
    name: 'Pro', price: '79 000', hot: true,
    desc: 'Faol sotuvchilar uchun',
    btn: 'Pro boshlash', btnHref: '/register',
    feats: ['Cheksiz infografika', 'Barcha shablonlar', 'Video yaratish', 'Matn yozish (AI)', 'PNG va JPG yuklab olish', "Prioritet qo'llab-quvvatlash"],
    no: ['Ovoz sintezi'],
  },
  {
    name: 'Business', price: '199 000', hot: false,
    desc: "Ko'p do'konli sotuvchilar uchun",
    btn: "Bog'lanish", btnHref: '/register',
    feats: ["5 ta do'kon", 'API kirish', 'Ovoz sintezi', 'Shaxsiy menejer', 'Maxsus shablonlar', 'Raqobat tahlili', "24/7 qo'llab-quvvatlash"],
    no: [],
  },
]

export default function Pricing() {
  return (
    <section id="narxlar" style={{ padding: '96px 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ marginBottom: 48 }}>
          <div style={{ fontSize: 13, color: '#a78bfa', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12 }}>Narxlar</div>
          <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight: 700, letterSpacing: '-0.03em' }}>
            Hammaga{' '}
            <span style={{ background: 'linear-gradient(135deg, #a78bfa, #60a5fa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>mos tarif</span>
          </h2>
          <p style={{ fontSize: 15, color: 'rgba(241,241,255,0.45)', marginTop: 10 }}>Istalgan vaqt bekor qilish mumkin · Yashirin to'lovlar yo'q</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, alignItems: 'stretch' }}>
          {plans.map((p, i) => (
            <div key={i} className="card-bg" style={{ padding: 28, display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden', borderColor: p.hot ? 'rgba(124,58,237,0.4)' : 'rgba(255,255,255,0.08)', transition: 'transform 0.2s, box-shadow 0.2s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 20px 48px rgba(0,0,0,0.3)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLDivElement).style.boxShadow = 'none' }}>
              {p.hot && <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, #7c3aed, #2563eb, #a78bfa)' }} />}
              {p.hot && <div style={{ display: 'inline-block', fontSize: 11, padding: '3px 10px', borderRadius: 100, background: 'linear-gradient(135deg, #7c3aed, #2563eb)', color: 'white', fontWeight: 700, marginBottom: 12, alignSelf: 'flex-start' }}>Eng mashhur</div>}
              <div style={{ fontSize: 15, fontWeight: 600, color: 'rgba(241,241,255,0.6)', marginBottom: 6 }}>{p.name}</div>
              <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 36, fontWeight: 700, marginBottom: 4 }}>
                {p.price} <span style={{ fontSize: 16, color: 'rgba(241,241,255,0.4)', fontFamily: 'inherit', fontWeight: 400 }}>so&apos;m</span>
              </div>
              <div style={{ fontSize: 13, color: 'rgba(241,241,255,0.4)', marginBottom: 20 }}>oyiga · {p.desc}</div>
              <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', marginBottom: 20 }} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1, marginBottom: 24 }}>
                {p.feats.map(f => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: 'rgba(241,241,255,0.7)' }}>
                    <span style={{ color: '#34d399', fontSize: 16, flexShrink: 0 }}>✓</span>{f}
                  </div>
                ))}
                {p.no.map(f => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: 'rgba(241,241,255,0.2)' }}>
                    <span style={{ color: 'rgba(255,255,255,0.15)', fontSize: 16, flexShrink: 0 }}>✗</span>{f}
                  </div>
                ))}
              </div>
              <Link href={p.btnHref} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 48, borderRadius: 12, fontSize: 15, fontWeight: 600, textDecoration: 'none', transition: 'opacity 0.2s', ...(p.hot ? { background: 'linear-gradient(135deg, #7c3aed, #2563eb)', color: 'white', border: 'none', boxShadow: '0 8px 24px rgba(124,58,237,0.3)' } : { background: 'transparent', color: 'rgba(241,241,255,0.8)', border: '1px solid rgba(255,255,255,0.12)' }) }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '1')}>{p.btn}</Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
