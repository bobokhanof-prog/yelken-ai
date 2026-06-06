'use client'
import Link from 'next/link'

export default function CTA() {
  return (
    <section style={{ padding: '0 24px 80px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ borderRadius: 24, padding: '72px 48px', background: 'linear-gradient(135deg, rgba(124,58,237,0.12), rgba(37,99,235,0.06))', border: '1px solid rgba(124,58,237,0.18)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)', top: -200, left: -100, pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(37,99,235,0.08) 0%, transparent 70%)', bottom: -150, right: -50, pointerEvents: 'none' }} />
          <div style={{ position: 'relative' }}>
            <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, letterSpacing: '-0.03em', marginBottom: 14 }}>
              Bugun boshlang &mdash;{' '}
              <span style={{ background: 'linear-gradient(135deg, #a78bfa, #60a5fa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>bepul</span>
            </h2>
            <p style={{ fontSize: 16, color: 'rgba(241,241,255,0.5)', marginBottom: 36, lineHeight: 1.65 }}>
              Birinchi 5 ta infografika bepul &middot; Kredit karta shart emas &middot; 30 soniyada tayyor
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/register" className="btn-primary" style={{ minWidth: 200, justifyContent: 'center' }}>Bepul boshlash &rarr;</Link>
              <Link href="#namunalar" className="btn-ghost" style={{ minWidth: 160, justifyContent: 'center' }}>&#9654; Demo ko&apos;rish</Link>
            </div>
            <div style={{ marginTop: 20, fontSize: 13, color: 'rgba(241,241,255,0.25)' }}>
              Ro&apos;yxatdan o&apos;tish 30 soniya &middot; Istalgan vaqt bekor qilish mumkin
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
