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
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: 12, padding: '13px 16px',
    fontSize: 14, color: '#f1f1ff',
    outline: 'none', transition: 'border-color 0.2s, box-shadow 0.2s',
    fontFamily: 'inherit',
  }

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    e.target.style.borderColor = 'rgba(129,140,248,0.5)'
    e.target.style.boxShadow = '0 0 0 3px rgba(129,140,248,0.08)'
  }
  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    e.target.style.borderColor = 'rgba(255,255,255,0.08)'
    e.target.style.boxShadow = 'none'
  }

  return (
    <main style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      position: 'relative',
      overflow: 'hidden',
      background: '#03030a',
      fontFamily: 'Plus Jakarta Sans, sans-serif',
    }}>

      {/* Grid background */}
      <div style={{
        position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0,
        backgroundImage: 'linear-gradient(rgba(129,140,248,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(129,140,248,0.03) 1px, transparent 1px)',
        backgroundSize: '72px 72px',
      }} />

      {/* Orbs */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        <div style={{ position: 'absolute', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(129,140,248,0.07) 0%, transparent 70%)', top: -200, left: -100 }} />
        <div style={{ position: 'absolute', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(56,189,248,0.05) 0%, transparent 70%)', bottom: -100, right: -80 }} />
      </div>

      <div style={{ width: '100%', maxWidth: 440, position: 'relative', zIndex: 1 }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <Link href="/" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 26 }}>⛵</span>
            <span style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontWeight: 700, fontSize: 24,
              background: 'linear-gradient(90deg, #818cf8, #38bdf8)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              display: 'inline-block',
            }}>YELKEN.AI</span>
          </Link>
          <p style={{ fontSize: 13, color: 'rgba(241,241,255,0.4)', marginTop: 10 }}>Bepul hisob yarating</p>
        </div>

        {/* Card */}
        <div style={{
          background: '#070710',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: 20,
          padding: '36px 32px',
          backdropFilter: 'blur(20px)',
          boxShadow: '0 24px 64px rgba(0,0,0,0.4)',
        }}>

          {/* Free plan badge */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 10,
            background: 'rgba(52,211,153,0.06)',
            border: '1px solid rgba(52,211,153,0.15)',
            borderRadius: 12, padding: '10px 14px', marginBottom: 24,
          }}>
            <span>🎁</span>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#34d399' }}>Bepul plan — hozir faol</div>
              <div style={{ fontSize: 12, color: 'rgba(241,241,255,0.3)', marginTop: 2 }}>Kredit karta ma&apos;lumoti shart emas</div>
            </div>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>

            {/* Email */}
            <div>
              <label style={{ display: 'block', fontSize: 13, color: 'rgba(241,241,255,0.5)', marginBottom: 8, fontWeight: 500 }}>Elektron pochta</label>
              <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="siz@example.com" style={inputStyle} onFocus={handleFocus} onBlur={handleBlur} />
            </div>

            {/* Password */}
            <div>
              <label style={{ display: 'block', fontSize: 13, color: 'rgba(241,241,255,0.5)', marginBottom: 8, fontWeight: 500 }}>Parol</label>
              <input type="password" required value={password} onChange={e => setPassword(e.target.value)} placeholder="Kamida 6 ta belgi" style={inputStyle} onFocus={handleFocus} onBlur={handleBlur} />
            </div>

            {/* Confirm */}
            <div>
              <label style={{ display: 'block', fontSize: 13, color: 'rgba(241,241,255,0.5)', marginBottom: 8, fontWeight: 500 }}>Parolni tasdiqlang</label>
              <input type="password" required value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="••••••••" style={inputStyle} onFocus={handleFocus} onBlur={handleBlur} />
            </div>

            {/* Error */}
            {error && (
              <div style={{
                borderRadius: 10,
                background: 'rgba(239,68,68,0.08)',
                border: '1px solid rgba(239,68,68,0.2)',
                padding: '10px 14px',
                fontSize: 13, color: '#f87171',
              }}>
                ⚠️ {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%', marginTop: 4,
                height: 48, borderRadius: 12,
                border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
                background: 'linear-gradient(135deg, #818cf8, #38bdf8)',
                color: '#fff', fontSize: 15, fontWeight: 700,
                fontFamily: 'inherit',
                opacity: loading ? 0.6 : 1,
                boxShadow: '0 4px 20px rgba(129,140,248,0.3)',
                transition: 'opacity 0.2s',
              }}
            >
              {loading ? "Yaratilmoqda..." : "Bepul boshlash →"}
            </button>

          </form>

          {/* Terms */}
          <p style={{ textAlign: 'center', fontSize: 12, color: 'rgba(241,241,255,0.22)', marginTop: 20, lineHeight: 1.6 }}>
            Davom etish orqali{' '}
            <a href="#" style={{ color: '#818cf8', textDecoration: 'none' }}>Foydalanish shartlari</a>
            {' '}va{' '}
            <a href="#" style={{ color: '#818cf8', textDecoration: 'none' }}>Maxfiylik siyosati</a>
            {' '}ga rozilik bildirasiz.
          </p>

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '24px 0' }}>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.06)' }} />
            <span style={{ fontSize: 12, color: 'rgba(241,241,255,0.2)' }}>allaqachon hisobingiz bormi?</span>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.06)' }} />
          </div>

          <Link
            href="/login"
            style={{
              display: 'flex', justifyContent: 'center', alignItems: 'center',
              width: '100%', boxSizing: 'border-box',
              height: 46, borderRadius: 12,
              border: '1px solid rgba(255,255,255,0.1)',
              background: 'rgba(255,255,255,0.04)',
              color: '#f1f1ff', fontSize: 14, fontWeight: 500,
              textDecoration: 'none', transition: 'background 0.2s',
            }}
          >
            Kirish →
          </Link>
        </div>

        {/* Trust badges */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginTop: 28, flexWrap: 'wrap' }}>
          {['🔒 SSL himoya', '✓ Spam yo\'q', '⚡ Darhol faol'].map(t => (
            <span key={t} style={{ fontSize: 12, color: 'rgba(241,241,255,0.2)' }}>{t}</span>
          ))}
        </div>

      </div>
    </main>
  )
}
