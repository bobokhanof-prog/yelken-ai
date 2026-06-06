'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function RegisterPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (password !== confirm) {
      setError('Parollar mos kelmadi')
      return
    }
    if (password.length < 6) {
      setError("Parol kamida 6 ta belgidan iborat bo'lishi kerak")
      return
    }
    setLoading(true)
    const { error } = await supabase.auth.signUp({ email, password })
    setLoading(false)
    if (error) {
      setError(error.message)
    } else {
      router.push('/dashboard')
    }
  }

  const inputStyle: React.CSSProperties = {
    width: '100%', boxSizing: 'border-box',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid var(--border)',
    borderRadius: 12, padding: '12px 16px',
    fontSize: 14, color: 'var(--text)',
    outline: 'none', transition: 'border-color 0.2s',
    fontFamily: 'inherit',
  }

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    e.target.style.borderColor = 'rgba(124,58,237,0.55)'
  }
  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    e.target.style.borderColor = 'var(--border)'
  }

  return (
    <main style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', position: 'relative', overflow: 'hidden' }}>

      {/* Background orbs */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        <div style={{ position: 'absolute', width: 560, height: 560, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.13) 0%, transparent 70%)', top: -160, left: -80 }} />
        <div style={{ position: 'absolute', width: 420, height: 420, borderRadius: '50%', background: 'radial-gradient(circle, rgba(37,99,235,0.09) 0%, transparent 70%)', bottom: -100, right: -80 }} />
      </div>

      <div style={{ width: '100%', maxWidth: 440, position: 'relative', zIndex: 1 }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <Link href="/" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 24 }}>⛵</span>
            <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 22, background: 'linear-gradient(135deg, #a78bfa, #60a5fa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>YELKEN.AI</span>
          </Link>
          <p style={{ fontSize: 14, color: 'var(--muted)', marginTop: 8 }}>Bepul hisob yarating</p>
        </div>

        {/* Card */}
        <div className="card-bg border-glow" style={{ padding: '36px 32px', backdropFilter: 'blur(16px)' }}>

          {/* Free plan badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(52,211,153,0.07)', border: '1px solid rgba(52,211,153,0.18)', borderRadius: 12, padding: '10px 14px', marginBottom: 24 }}>
            <span>🎁</span>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#34d399' }}>Bepul plan — hozir faol</div>
              <div style={{ fontSize: 12, color: 'rgba(241,241,255,0.3)', marginTop: 2 }}>Kredit karta ma&apos;lumoti shart emas</div>
            </div>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

            {/* Email */}
            <div>
              <label style={{ display: 'block', fontSize: 13, color: 'var(--muted)', marginBottom: 8, fontWeight: 500 }}>Elektron pochta</label>
              <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="siz@example.com" style={inputStyle} onFocus={handleFocus} onBlur={handleBlur} />
            </div>

            {/* Password */}
            <div>
              <label style={{ display: 'block', fontSize: 13, color: 'var(--muted)', marginBottom: 8, fontWeight: 500 }}>Parol</label>
              <input type="password" required value={password} onChange={e => setPassword(e.target.value)} placeholder="Kamida 6 ta belgi" style={inputStyle} onFocus={handleFocus} onBlur={handleBlur} />
            </div>

            {/* Confirm */}
            <div>
              <label style={{ display: 'block', fontSize: 13, color: 'var(--muted)', marginBottom: 8, fontWeight: 500 }}>Parolni tasdiqlang</label>
              <input type="password" required value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="••••••••" style={inputStyle} onFocus={handleFocus} onBlur={handleBlur} />
            </div>

            {/* Error */}
            {error && (
              <div style={{ borderRadius: 10, background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.25)', padding: '10px 14px', fontSize: 13, color: '#f87171' }}>
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary"
              style={{ width: '100%', marginTop: 4, opacity: loading ? 0.6 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}
            >
              {loading ? "Yaratilmoqda..." : "⚡ Bepul boshlash"}
            </button>

          </form>

          {/* Terms */}
          <p style={{ textAlign: 'center', fontSize: 12, color: 'rgba(241,241,255,0.22)', marginTop: 16, lineHeight: 1.6 }}>
            Davom etish orqali{' '}
            <a href="#" style={{ color: '#a78bfa', textDecoration: 'none' }}>Foydalanish shartlari</a>
            {' '}va{' '}
            <a href="#" style={{ color: '#a78bfa', textDecoration: 'none' }}>Maxfiylik siyosati</a>
            {' '}ga rozilik bildirasiz.
          </p>

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '20px 0' }}>
            <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
            <span style={{ fontSize: 12, color: 'rgba(241,241,255,0.2)' }}>allaqachon hisobingiz bormi?</span>
            <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
          </div>

          <Link href="/login" className="btn-ghost" style={{ width: '100%', boxSizing: 'border-box', justifyContent: 'center' }}>
            Kirish →
          </Link>
        </div>

        {/* Trust */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginTop: 24, flexWrap: 'wrap' }}>
          {['🔒 SSL himoya', '✓ Spam yo\'q', '⚡ Darhol faol'].map(t => (
            <span key={t} style={{ fontSize: 12, color: 'rgba(241,241,255,0.2)' }}>{t}</span>
          ))}
        </div>
      </div>
    </main>
  )
}
