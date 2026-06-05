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

  return (
    <main className="min-h-screen flex items-center justify-center px-4" style={{ background: '#03030a' }}>
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="mb-8 flex flex-col items-center gap-3">
          <Link href="/" className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-blue-400 flex items-center justify-center text-white font-bold">YA</div>
            <span className="text-white font-semibold text-lg">YELKEN.AI</span>
          </Link>
          <h1 className="mt-2 text-2xl font-bold text-white">Ro'yxatdan o'tish</h1>
          <p className="text-slate-400 text-sm">Birinchi 5 ta bepul — kredit karta shart emas</p>
        </div>

        {/* Card */}
        <div className="rounded-2xl border border-slate-700 bg-slate-900/80 p-8 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Elektron pochta</label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="siz@example.com"
                className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white placeholder-slate-500 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Parol</label>
              <input
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Kamida 6 ta belgi"
                className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white placeholder-slate-500 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Parolni tasdiqlang</label>
              <input
                type="password"
                required
                value={confirm}
                onChange={e => setConfirm(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white placeholder-slate-500 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
              />
            </div>

            {error && (
              <div className="rounded-lg bg-red-500/10 border border-red-500/30 px-4 py-3 text-sm text-red-400">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white font-medium transition"
            >
              {loading ? "Ro'yxatdan o'tilmoqda..." : "Bepul boshlash"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-400">
            Hisobingiz bormi?{' '}
            <Link href="/login" className="text-indigo-400 hover:text-indigo-300 font-medium">
              Kirish
            </Link>
          </p>
        </div>

        <p className="mt-4 text-center text-xs text-slate-500">
          Ro'yxatdan o'tish orqali siz{' '}
          <a href="#" className="text-slate-400 hover:text-white underline">Foydalanish shartlari</a>
          {' '}va{' '}
          <a href="#" className="text-slate-400 hover:text-white underline">Maxfiylik siyosati</a>
          ga rozilik bildirasiz.
        </p>
      </div>
    </main>
  )
}
