'use client'
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

const services = [
  {
    icon: '🖼️',
    title: 'AI Infografika',
    desc: "Mahsulot uchun professional infografika yarating",
    badge: 'Mashhur',
    badgeColor: 'bg-indigo-500/20 text-indigo-300 ring-indigo-500/30',
    accent: 'from-indigo-500 to-purple-500',
    href: '/dashboard/infografika',
  },
  {
    icon: '🎬',
    title: 'Video Reklama',
    desc: 'Qisqa formatli video kontentlar',
    badge: 'Yangi',
    badgeColor: 'bg-emerald-500/20 text-emerald-300 ring-emerald-500/30',
    accent: 'from-emerald-500 to-teal-500',
  },
  {
    icon: '✍️',
    title: 'Matn Yozish',
    desc: "Sotuvga yo'naltirilgan sarlavha va tavsiflar",
    badge: 'Beta',
    badgeColor: 'bg-amber-500/20 text-amber-300 ring-amber-500/30',
    accent: 'from-amber-500 to-orange-500',
  },
  {
    icon: '🎙️',
    title: 'Ovoz Sintezi',
    desc: 'Tabiiy ovozli audio narratsiya',
    badge: 'Tez kunda',
    badgeColor: 'bg-slate-500/20 text-slate-400 ring-slate-500/30',
    accent: 'from-pink-500 to-rose-500',
    disabled: true,
  },
  {
    icon: '🎨',
    title: 'Brend Kit',
    desc: "Mahalliy bozorga mos brend uslubi",
    badge: 'Pro',
    badgeColor: 'bg-violet-500/20 text-violet-300 ring-violet-500/30',
    accent: 'from-violet-500 to-fuchsia-500',
  },
  {
    icon: '📊',
    title: 'Raqobat Tahlili',
    desc: "Bozor va raqobatchilar tahlili",
    badge: 'Mashhur',
    badgeColor: 'bg-indigo-500/20 text-indigo-300 ring-indigo-500/30',
    accent: 'from-sky-500 to-blue-500',
  },
]

const stats = [
  { label: "Yaratilgan kontent", value: '0', unit: 'ta', icon: '⚡', change: null },
  { label: "Bepul kredit", value: '5', unit: 'ta', icon: '🎁', change: null },
  { label: 'Konversiya', value: '—', unit: '', icon: '📈', change: null },
  { label: "Faol tarif", value: 'Bepul', unit: '', icon: '💎', change: null },
]

const navItems = [
  { icon: '▣', label: 'Dashboard', href: '/dashboard', active: true },
  { icon: '⚡', label: "Loyihalar", href: '#', active: false },
  { icon: '📁', label: "Kutubxona", href: '#', active: false },
  { icon: '📊', label: 'Tahlil', href: '#', active: false },
  { icon: '⚙️', label: 'Sozlamalar', href: '#', active: false },
]

export default function DashboardPage() {
  const router = useRouter()
  const [userEmail, setUserEmail] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        router.replace('/login')
      } else {
        setUserEmail(session.user.email ?? null)
        setLoading(false)
      }
    })
  }, [router])

  async function handleSignOut() {
    await supabase.auth.signOut()
    router.replace('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#03030a' }}>
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-blue-400 animate-pulse" />
          <p className="text-slate-400 text-sm">Yuklanmoqda...</p>
        </div>
      </div>
    )
  }

  const initials = userEmail ? userEmail[0].toUpperCase() : 'U'

  return (
    <div className="min-h-screen flex" style={{ background: '#03030a' }}>

      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Sidebar ── */}
      <aside className={`
        fixed inset-y-0 left-0 z-30 w-64 flex flex-col border-r border-slate-800 bg-slate-950/90 backdrop-blur
        transition-transform duration-300
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:relative lg:translate-x-0
      `}>
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-800">
          <Link href="/" className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-400 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-indigo-500/20">
              YA
            </div>
            <span className="text-white font-semibold tracking-wide">YELKEN.AI</span>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
          <p className="px-3 mb-3 text-xs font-semibold text-slate-500 uppercase tracking-widest">Menyu</p>
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                item.active
                  ? 'bg-indigo-600/20 text-indigo-300 ring-1 ring-indigo-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </Link>
          ))}

          <div className="pt-6">
            <p className="px-3 mb-3 text-xs font-semibold text-slate-500 uppercase tracking-widest">Xizmatlar</p>
            {services.map((s) => (
              <button
                key={s.title}
                disabled={s.disabled}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-400 hover:text-white hover:bg-slate-800/60 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <span>{s.icon}</span>
                {s.title}
              </button>
            ))}
          </div>
        </nav>

        {/* User section */}
        <div className="px-3 py-4 border-t border-slate-800">
          <div className="flex items-center gap-3 px-3 py-3 rounded-xl bg-slate-800/50 ring-1 ring-slate-700/50">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-500 to-blue-400 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              {initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-white font-medium truncate">{userEmail}</p>
              <p className="text-xs text-slate-400">Bepul tarif</p>
            </div>
            <button
              onClick={handleSignOut}
              title="Chiqish"
              className="text-slate-500 hover:text-red-400 transition text-lg flex-shrink-0"
            >
              ↪
            </button>
          </div>
        </div>
      </aside>

      {/* ── Main content ── */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Top bar */}
        <header className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden text-slate-400 hover:text-white transition"
              onClick={() => setSidebarOpen(true)}
            >
              ☰
            </button>
            <div>
              <h1 className="text-white font-semibold text-lg leading-none">Dashboard</h1>
              <p className="text-slate-400 text-xs mt-0.5">Xush kelibsiz 👋</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Plan badge */}
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300 ring-1 ring-indigo-500/30">
              💎 Bepul tarif
            </span>
            <Link
              href="#"
              className="inline-flex h-9 items-center gap-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 px-4 text-sm font-medium text-white transition shadow-lg shadow-indigo-500/20"
            >
              ↑ Upgrade
            </Link>
            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-indigo-500 to-blue-400 flex items-center justify-center text-white text-sm font-bold">
              {initials}
            </div>
          </div>
        </header>

        {/* Page body */}
        <main className="flex-1 p-6 space-y-8 overflow-y-auto">

          {/* Welcome banner */}
          <div className="relative overflow-hidden rounded-2xl border border-indigo-500/20 bg-gradient-to-r from-indigo-900/40 via-slate-900/60 to-slate-900/40 p-6">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/5 to-transparent" />
            <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-white">Boshlang'ich rejaga xush kelibsiz!</h2>
                <p className="mt-1 text-slate-300 text-sm">
                  Sizda <span className="text-indigo-300 font-semibold">5 ta bepul kredit</span> bor. Birinchi kontentingizni yarating.
                </p>
              </div>
              <Link
                href="#services"
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-5 text-sm font-medium text-white transition shadow-lg shadow-indigo-500/20 flex-shrink-0"
              >
                Boshlash →
              </Link>
            </div>
          </div>

          {/* Stats grid */}
          <div>
            <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-4">Statistika</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 hover:border-slate-700 transition"
                >
                  <div className="flex items-start justify-between">
                    <span className="text-2xl">{stat.icon}</span>
                  </div>
                  <div className="mt-3 flex items-end gap-1">
                    <span className="text-3xl font-extrabold text-white">{stat.value}</span>
                    {stat.unit && <span className="mb-0.5 text-sm text-slate-400">{stat.unit}</span>}
                  </div>
                  <p className="mt-1 text-xs text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Services grid */}
          <div id="services">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest">Xizmatlar</h2>
              <span className="text-xs text-slate-500">6 ta xizmat mavjud</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {services.map((service) => (
                <div
                  key={service.title}
                  className={`group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition-all duration-200 ${
                    service.disabled
                      ? 'opacity-50 cursor-not-allowed'
                      : 'hover:border-slate-600 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/30 cursor-pointer'
                  }`}
                >
                  {/* gradient glow on hover */}
                  {!service.disabled && (
                    <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br ${service.accent} pointer-events-none`}
                      style={{ opacity: 0 }}
                      onMouseEnter={e => (e.currentTarget.style.opacity = '0.04')}
                      onMouseLeave={e => (e.currentTarget.style.opacity = '0')}
                    />
                  )}

                  <div className="flex items-start justify-between mb-4">
                    <div className={`h-12 w-12 rounded-2xl bg-gradient-to-br ${service.accent} flex items-center justify-center text-2xl shadow-lg`}>
                      {service.icon}
                    </div>
                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ${service.badgeColor}`}>
                      {service.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold text-white mb-1">{service.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{service.desc}</p>

                  <div className="mt-5">
                    {service.disabled ? (
                      <span className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-slate-800 px-4 text-xs font-medium text-slate-500 ring-1 ring-slate-700">
                        🔒 Tez kunda
                      </span>
                    ) : (
                      <Link href={(service as typeof service & { href?: string }).href ?? '#'} className={`inline-flex h-9 items-center gap-1.5 rounded-xl bg-gradient-to-r ${service.accent} px-4 text-xs font-semibold text-white shadow-md transition hover:opacity-90`}>
                        Boshlash →
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent activity */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest">
                So'nggi faollik
              </h2>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 overflow-hidden">
              <div className="flex flex-col items-center justify-center py-16 text-center px-6">
                <div className="h-16 w-16 rounded-2xl bg-slate-800 flex items-center justify-center text-3xl mb-4">
                  📭
                </div>
                <p className="text-slate-300 font-medium">Hali hech narsa yaratilmagan</p>
                <p className="text-slate-500 text-sm mt-1">
                  Birinchi kontentingizni yarating va bu yerda ko'ring
                </p>
                <Link
                  href="#services"
                  className="mt-5 inline-flex h-9 items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-4 text-sm font-medium text-white transition"
                >
                  Xizmatni tanlang →
                </Link>
              </div>
            </div>
          </div>

          {/* Upgrade CTA */}
          <div className="relative overflow-hidden rounded-2xl border border-slate-700 bg-gradient-to-r from-slate-900 to-slate-900 p-px">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 opacity-20 rounded-2xl" />
            <div className="relative rounded-2xl bg-slate-900/95 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-indigo-400 uppercase tracking-widest mb-1">Pro tarif</p>
                <h3 className="text-lg font-bold text-white">Cheksiz imkoniyatlarga ega bo'ling</h3>
                <p className="text-slate-400 text-sm mt-1">
                  Video yaratish, matn yozish, prioritet support — oyiga atigi{' '}
                  <span className="text-white font-semibold">79 000 so'm</span>
                </p>
              </div>
              <div className="flex gap-3 flex-shrink-0">
                <Link
                  href="/#pricing"
                  className="inline-flex h-10 items-center rounded-xl border border-slate-700 bg-slate-800 px-4 text-sm font-medium text-slate-200 hover:bg-slate-700 transition"
                >
                  Tariflarni ko'rish
                </Link>
                <Link
                  href="#"
                  className="inline-flex h-10 items-center rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:opacity-90 px-4 text-sm font-semibold text-white transition shadow-lg shadow-indigo-500/20"
                >
                  Upgrade →
                </Link>
              </div>
            </div>
          </div>

        </main>
      </div>
    </div>
  )
}
