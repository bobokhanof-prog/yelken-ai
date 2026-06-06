'use client'
export default function FloatingNumbers() {
  const stats = [
    { number: '50 000+', label: "Yaratilgan infografika" },
    { number: '2 000+', label: 'Faol mijozlar' },
    { number: '98%', label: 'Mamnunlik darajasi' },
    { number: '~30s', label: "O'rtacha yaratish vaqti" },
  ]

  return (
    <section style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.08), rgba(37,99,235,0.05))', borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)', padding: '48px 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {stats.map((s, i) => (
          <div key={i} style={{ textAlign: 'center', padding: '0 24px', borderRight: i < 3 ? '1px solid rgba(255,255,255,0.06)' : 'none' }}>
            <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: 700, background: 'linear-gradient(135deg, #a78bfa, #60a5fa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', marginBottom: 6 }}>{s.number}</div>
            <div style={{ fontSize: 14, color: 'rgba(241,241,255,0.45)', fontWeight: 500 }}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
