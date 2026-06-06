'use client'
import Link from 'next/link'
import { useState } from 'react'

export default function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // TODO: auth logic
    setTimeout(() => setLoading(false), 1500)
  }

  const inputStyle: React.CSSProperties = {
    width: '100%', boxSizing: 'border-box',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 12, padding: '12px 16px',
    fontSize: 14, color: '#f1f1ff',
    outline: 'none', transition: 'border-color 0.2s',
  }

  return (
    <main style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', padding: '24px' }}>

      {/* Background orbs */}
      <div style={{ position: 'fixed', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)', top: -150, left: -100, pointerEvents: 'none' }} />
      <div style={{ position: 'fixed', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(37,99,235,0.08) 0%, transparent 70%)', bottom: -100, right: -100, pointerEvents: 'none' }} />

      <div style={{ width: '100%', maxWidth: 440, position: 'relative', zIndex: 1 }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <Link href="/" style={{ textDecoration: 'none' }}>
            <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 26, fontWeight: 700, background: 'linear-gradient(135deg, #a78bfa, #60a5fa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              yelken.ai
            </span>
          </Link>
          <p style={{ fontSize: 14, color: 'rgba(241,241,255,0.4)', marginTop: 8 }}>Bepul hisob yarating</p>
        </div>

        {/* Card */}
        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, padding: '36px 32px', backdropFilter: 'blur(12px)' }}>

          {/* Plan badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(52,211,153,0.08)', border: '1px solid rgba(52,211,153,0.2)', borderRadius: 10, padding: '10px 14px', marginBottom: 24 }}>
            <span style={{ fontSize: 16 }}>🎁</span>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#34d399' }}>Bepul plan — hozir faol</div>
              <div style={{ fontSize: 12, color: 'rgba(241,241,255,0.35)', marginTop: 1 }}>Karta ma&apos;lumoti shart emas</div>
            </div>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

            {/* Name */}
            <div>
              <label style={{ display: 'block', fontSize: 13, color: 'rgba(241,241,255,0.5)', marginBottom: 8, fontWeight: 500 }}>Ism</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Ismingiz"
                required
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = 'rgba(124,58,237,0.6)'}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
              />
            </div>

            {/* Email */}
            <div>
              <label style={{ display: 'block', fontSize: 13, color: 'rgba(241,241,255,0.5)', marginBottom: 8, fontWeight: 500 }}>Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="siz@example.com"
                required
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = 'rgba(124,58,237,0.6)'}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
              />
            </div>

            {/* Password */}
            <div>
              <label style={{ display: 'block', fontSize: 13, color: 'rgba(241,241,255,0.5)', marginBottom: 8, fontWeight: 500 }}>Parol</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Kamida 8 ta belgi"
                required
                minLength={8}
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = 'rgba(124,58,237,0.6)'}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              style={{
                marginTop: 8,
                width: '100%', padding: '13px',
                background: loading ? 'rgba(124,58,237,0.5)' : 'linear-gradient(135deg, #7c3aed, #6d28d9)',
                border: 'none', borderRadius: 12,
                fontSize: 14, fontWeight: 700, color: 'white',
                cursor: loading ? 'not-allowed' : 'pointer',
                boxShadow: '0 4px 20px rgba(124,58,237,0.3)',
              }}
            >
              {loading ? 'Yaratilmoqda...' : '⚡ Hisob yaratish'}
            </button>

          </form>

          {/* Terms */}
          <p style={{ textAlign: 'center', fontSize: 12, color: 'rgba(241,241,255,0.25)', marginTop: 16, lineHeight: 1.6 }}>
            Davom etish orqali{' '}
            <Link href="/terms" style={{ color: '#a78bfa', textDecoration: 'none' }}>Foydalanish shartlari</Link>
            {' '}va{' '}
            <Link href="/privacy" style={{ color: '#a78bfa', textDecoration: 'none' }}>Maxfiylik siyosati</Link>
            {' '}ga rozilik bildirasiz.
          </p>

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '20px 0' }}>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.07)' }} />
            <span style={{ fontSize: 12, color: 'rgba(241,241,255,0.25)' }}>allaqachon hisobingiz bormi?</span>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.07)' }} />
          </div>

          <Link href="/login" style={{
            display: 'block', textAlign: 'center',
            padding: '12px', borderRadius: 12,
            border: '1px solid rgba(124,58,237,0.3)',
            fontSize: 14, fontWeight: 600, color: '#a78bfa',
            textDecoration: 'none', transition: 'border-color 0.2s',
          }}>
            Kirish →
          </Link>
        </div>

        {/* Trust badges */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 20, marginTop: 24, flexWrap: 'wrap' }}>
          {['🔒 SSL himoya', '✓ Spam yo\'q', '⚡ Darhol faol'].map(t => (
            <span key={t} style={{ fontSize: 12, color: 'rgba(241,241,255,0.25)' }}>{t}</span>
          ))}
        </div>
      </div>
    </main>
  )
}
