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
    badgeColor: '#818cf8',
    accent: 'linear-gradient(135deg, #818cf8, #38bdf8)',
    href: '/dashboard/infografika',
    disabled: false,
  },
  {
    icon: '🎬',
    title: 'Video Reklama',
    desc: 'Qisqa formatli video kontentlar',
    badge: 'Yangi',
    badgeColor: '#34d399',
    accent: 'linear-gradient(135deg, #34d399, #38bdf8)',
    disabled: false,
  },
  {
    icon: '✍️',
    title: 'Matn Yozish',
    desc: "Sotuvga yo'naltirilgan sarlavha va tavsiflar",
    badge: 'Beta',
    badgeColor: '#fb923c',
    accent: 'linear-gradient(135deg, #fb923c, #f59e0b)',
    href: '/dashboard/matn',
    disabled: false,
  },
  {
    icon: '🎙️',
    title: 'Ovoz Sintezi',
    desc: 'Tabiiy ovozli audio narratsiya',
    badge: 'Tez kunda',
    badgeColor: '#64748b',
    accent: 'linear-gradient(135deg, #e879f9, #ec4899)',
    disabled: true,
  },
  {
    icon: '🎨',
    title: 'Brend Kit',
    desc: "Mahalliy bozorga mos brend uslubi",
    badge: 'Pro',
    badgeColor: '#a78bfa',
    accent: 'linear-gradient(135deg, #a78bfa, #e879f9)',
    disabled: false,
  },
  {
    icon: '📊',
    title: 'Raqobat Tahlili',
    desc: "Bozor va raqobatchilar tahlili",
    badge: 'Mashhur',
    badgeColor: '#38bdf8',
    accent: 'linear-gradient(135deg, #38bdf8, #818cf8)',
    disabled: false,
  },
]

const stats = [
  { label: "Yaratilgan kontent", value: '0', unit: 'ta', icon: '⚡' },
  { label: "Bepul kredit", value: '5', unit: 'ta', icon: '🎁' },
  { label: 'Konversiya', value: '—', unit: '', icon: '📈' },
  { label: "Faol tarif", value: 'Bepul', unit: '', icon: '💎' },
]

const navItems = [
  { icon: '▣', label: 'Mening sahifam', href: '/dashboard', active: true },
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
          <div className="h-10 w-10 rounded-full animate-pulse" style={{ background: 'linear-gradient(135deg, #818cf8, #38bdf8)' }} />
          <p className="text-sm" style={{ color: 'rgba(241,241,255,0.45)' }}>Yuklanmoqda...</p>
        </div>
      </div>
    )
  }

  const initials = userEmail ? userEmail[0].toUpperCase() : 'U'

  return (
    <div className="min-h-screen flex" style={{ background: '#03030a', color: '#f1f1ff' }}>

      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 lg:hidden"
          style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Sidebar ── */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-64 flex flex-col transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0`}
        style={{
          background: '#070710',
          borderRight: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-5" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <Link href="/" className="flex items-center gap-2 no-underline">
            <span className="text-2xl">⛵</span>
            <span className="font-bold text-lg tracking-tight" style={{
              background: 'linear-gradient(90deg, #818cf8, #38bdf8)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              YELKEN.AI
            </span>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-6 overflow-y-auto" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          <p className="px-3 mb-3 text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(241,241,255,0.25)' }}>Menyu</p>
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all no-underline"
              style={item.active ? {
                background: 'rgba(129,140,248,0.12)',
                color: '#818cf8',
                boxShadow: 'inset 0 0 0 1px rgba(129,140,248,0.25)',
              } : {
                color: 'rgba(241,241,255,0.45)',
              }}
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </Link>
          ))}

          <div className="pt-6">
            <p className="px-3 mb-3 text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(241,241,255,0.25)' }}>Xizmatlar</p>
            {services.map((s) => (
              <button
                key={s.title}
                disabled={s.disabled}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all text-left"
                style={{ color: 'rgba(241,241,255,0.45)', background: 'transparent', border: 'none', cursor: s.disabled ? 'not-allowed' : 'pointer', opacity: s.disabled ? 0.4 : 1 }}
              >
                <span>{s.icon}</span>
                {s.title}
              </button>
            ))}
          </div>
        </nav>

        {/* User */}
        <div className="px-3 py-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="flex items-center gap-3 px-3 py-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.07)' }}>
            <div className="h-8 w-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ background: 'linear-gradient(135deg, #818cf8, #38bdf8)' }}>
              {initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate" style={{ color: '#f1f1ff' }}>{userEmail}</p>
              <p className="text-xs" style={{ color: 'rgba(241,241,255,0.35)' }}>Bepul tarif</p>
            </div>
            <button onClick={handleSignOut} title="Chiqish" className="text-lg flex-shrink-0 transition" style={{ color: 'rgba(241,241,255,0.3)', background: 'none', border: 'none', cursor: 'pointer' }}>
              ↪
            </button>
          </div>
        </div>
      </aside>

      {/* ── Main ── */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Topbar */}
        <header
          className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', background: 'rgba(3,3,10,0.85)', backdropFilter: 'blur(20px)' }}
        >
          <div className="flex items-center gap-4">
            <button className="lg:hidden transition" style={{ color: 'rgba(241,241,255,0.45)', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem' }} onClick={() => setSidebarOpen(true)}>
              ☰
            </button>
            <div>
              <h1 className="font-semibold text-lg leading-none" style={{ color: '#f1f1ff' }}>Mening sahifam</h1>
              <p className="text-xs mt-0.5" style={{ color: 'rgba(241,241,255,0.45)' }}>Xush kelibsiz 👋</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium" style={{ background: 'rgba(129,140,248,0.1)', color: '#818cf8', boxShadow: 'inset 0 0 0 1px rgba(129,140,248,0.25)' }}>
              💎 Bepul tarif
            </span>
            <Link
              href="#"
              className="inline-flex h-9 items-center gap-2 rounded-lg px-4 text-sm font-semibold text-white transition no-underline"
              style={{ background: 'linear-gradient(135deg, #818cf8, #38bdf8)', boxShadow: '0 4px 16px rgba(129,140,248,0.3)' }}
            >
              ↑ Upgrade
            </Link>
            <div className="h-9 w-9 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ background: 'linear-gradient(135deg, #818cf8, #38bdf8)' }}>
              {initials}
            </div>
          </div>
        </header>

        {/* Body */}
        <main className="flex-1 p-6 overflow-y-auto" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

          {/* Welcome banner */}
          <div className="relative overflow-hidden rounded-2xl p-6" style={{
            background: 'linear-gradient(135deg, rgba(129,140,248,0.1), rgba(56,189,248,0.05))',
            border: '1px solid rgba(129,140,248,0.2)',
          }}>
            <div style={{
              position: 'absolute', inset: 0,
              background: 'radial-gradient(ellipse at 0% 50%, rgba(129,140,248,0.08), transparent)',
              pointerEvents: 'none',
            }} />
            <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold" style={{ color: '#f1f1ff' }}>Boshlang'ich rejaga xush kelibsiz!</h2>
                <p className="mt-1 text-sm" style={{ color: 'rgba(241,241,255,0.6)' }}>
                  Sizda <span style={{ color: '#818cf8', fontWeight: 600 }}>5 ta bepul kredit</span> bor. Birinchi kontentingizni yarating.
                </p>
              </div>
              <Link
                href="#services"
                className="inline-flex h-10 items-center gap-2 rounded-xl px-5 text-sm font-semibold text-white transition no-underline flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #818cf8, #38bdf8)', boxShadow: '0 4px 20px rgba(129,140,248,0.3)' }}
              >
                Boshlash →
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'rgba(241,241,255,0.3)' }}>Statistika</p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl p-5 transition"
                  style={{ background: '#070710', border: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <span className="text-2xl">{stat.icon}</span>
                  <div className="mt-3 flex items-end gap-1">
                    <span className="text-3xl font-extrabold" style={{ color: '#f1f1ff' }}>{stat.value}</span>
                    {stat.unit && <span className="mb-0.5 text-sm" style={{ color: 'rgba(241,241,255,0.4)' }}>{stat.unit}</span>}
                  </div>
                  <p className="mt-1 text-xs" style={{ color: 'rgba(241,241,255,0.4)' }}>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Services */}
          <div id="services">
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(241,241,255,0.3)' }}>Xizmatlar</p>
              <span className="text-xs" style={{ color: 'rgba(241,241,255,0.25)' }}>6 ta xizmat mavjud</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="group relative overflow-hidden rounded-2xl p-6 transition-all duration-200 flex flex-col"
                  style={{
                    background: '#070710',
                    border: '1px solid rgba(255,255,255,0.06)',
                    opacity: service.disabled ? 0.5 : 1,
                    cursor: service.disabled ? 'not-allowed' : 'pointer',
                  }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="h-12 w-12 rounded-2xl flex items-center justify-center text-2xl" style={{ background: service.accent }}>
                      {service.icon}
                    </div>
                    <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold" style={{
                      background: `${service.badgeColor}18`,
                      color: service.badgeColor,
                      boxShadow: `inset 0 0 0 1px ${service.badgeColor}40`,
                    }}>
                      {service.badge}
                    </span>
                  </div>

                  <div className="flex-1">
                    <h3 className="text-base font-semibold mb-1" style={{ color: '#f1f1ff' }}>{service.title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'rgba(241,241,255,0.45)' }}>{service.desc}</p>
                  </div>

                  <div className="mt-5 flex-shrink-0">
                    {service.disabled ? (
                      <span className="inline-flex h-9 items-center gap-1.5 rounded-xl px-4 text-xs font-medium" style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(241,241,255,0.3)', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.08)' }}>
                        🔒 Tez kunda
                      </span>
                    ) : (
                      <Link
                        href={(service as typeof service & { href?: string }).href ?? '#'}
                        className="inline-flex h-9 items-center gap-1.5 rounded-xl px-4 text-xs font-semibold text-white transition no-underline"
                        style={{ background: service.accent, boxShadow: '0 4px 14px rgba(129,140,248,0.2)' }}
                      >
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
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'rgba(241,241,255,0.3)' }}>So&apos;nggi faollik</p>
            <div className="rounded-2xl overflow-hidden" style={{ background: '#070710', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="flex flex-col items-center justify-center py-16 text-center px-6">
                <div className="h-16 w-16 rounded-2xl flex items-center justify-center text-3xl mb-4" style={{ background: 'rgba(255,255,255,0.04)' }}>
                  📭
                </div>
                <p className="font-medium" style={{ color: '#f1f1ff' }}>Hali hech narsa yaratilmagan</p>
                <p className="text-sm mt-1" style={{ color: 'rgba(241,241,255,0.35)' }}>Birinchi kontentingizni yarating va bu yerda ko&apos;ring</p>
                <Link
                  href="#services"
                  className="mt-5 inline-flex h-9 items-center gap-2 rounded-xl px-4 text-sm font-semibold text-white transition no-underline"
                  style={{ background: 'linear-gradient(135deg, #818cf8, #38bdf8)' }}
                >
                  Xizmatni tanlang →
                </Link>
              </div>
            </div>
          </div>

          {/* Upgrade CTA */}
          <div className="relative overflow-hidden rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4" style={{ background: '#070710', boxShadow: '0 0 0 1px rgba(129,140,248,0.5), 0 0 0 1px rgba(56,189,248,0.3)' }}>
            <div style={{ position: 'absolute', inset: 0, borderRadius: '1rem', background: 'linear-gradient(135deg, rgba(129,140,248,0.08), rgba(56,189,248,0.04))', pointerEvents: 'none' }} />
            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: '#818cf8' }}>Pro tarif</p>
              <h3 className="text-lg font-bold" style={{ color: '#f1f1ff' }}>Cheksiz imkoniyatlarga ega bo&apos;ling</h3>
              <p className="text-sm mt-1" style={{ color: 'rgba(241,241,255,0.45)' }}>Video yaratish, matn yozish, prioritet support — oyiga atigi <span style={{ color: '#f1f1ff', fontWeight: 600 }}>79 000 so&apos;m</span></p>
            </div>
            <div className="flex gap-3 flex-shrink-0 relative">
              <Link href="/#pricing" className="inline-flex h-10 items-center rounded-xl px-4 text-sm font-medium transition no-underline" style={{ background: 'rgba(255,255,255,0.06)', color: '#f1f1ff', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.1)' }}>Tariflarni ko&apos;rish</Link>
              <Link href="#" className="inline-flex h-10 items-center rounded-xl px-4 text-sm font-semibold text-white transition no-underline" style={{ background: 'linear-gradient(135deg, #818cf8, #38bdf8)', boxShadow: '0 4px 20px rgba(129,140,248,0.3)' }}>Upgrade →</Link>
            </div>
          </div>

        </main>
      </div>
    </div>
  )
}
