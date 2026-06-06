'use client'
import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: scrolled ? 'rgba(5,5,15,0.9)' : 'transparent',
      backdropFilter: 'blur(20px)',
      borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
      transition: 'all 0.3s'
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
          <span style={{ fontSize: 20 }}>⛵</span>
          <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: 18, background: 'linear-gradient(135deg, #a78bfa, #60a5fa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>YELKEN.AI</span>
        </Link>
        <div style={{ display: 'flex', gap: 4, listStyle: 'none' }}>
          {[['Xizmatlar','#xizmatlar'],['Namunalar','#namunalar'],['Narxlar','#narxlar'],['FAQ','#faq']].map(([item, href]) => (
            <a key={item} href={href} style={{ color: 'rgba(241,241,255,0.6)', textDecoration: 'none', padding: '8px 14px', borderRadius: 8, fontSize: 14, fontWeight: 500, transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#f1f1ff')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(241,241,255,0.6)')}>{item}</a>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <Link href="/login" className="btn-ghost" style={{ height: 40, padding: '0 20px', fontSize: 14 }}>Kirish</Link>
          <Link href="/register" className="btn-primary" style={{ height: 40, padding: '0 20px', fontSize: 14 }}>Bepul boshlash →</Link>
        </div>
      </div>
      <div style={{ height: 2, background: 'linear-gradient(90deg, transparent, #7c3aed, #2563eb, #f59e0b, transparent)' }} />
    </nav>
  )
}
