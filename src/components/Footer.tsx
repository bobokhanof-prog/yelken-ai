'use client'
import React from 'react'
import Link from 'next/link'

export default function Footer(){
  return (
    <footer className="mt-16 border-t" style={{borderColor:'rgba(109,40,217,0.06)'}}>
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-6 text-[var(--muted)]">
        <div>
          <div className="heading text-violet-blue font-bold">⛵ YELKEN.AI</div>
          <p className="mt-3 text-sm">AI yordamida infografika va reklama kontentlari — mahalliy sotuvchilar uchun.</p>
          <div className="mt-4 flex gap-3">
            <div className="h-8 w-8 rounded-full bg-[rgba(255,255,255,0.02)]"></div>
            <div className="h-8 w-8 rounded-full bg-[rgba(255,255,255,0.02)]"></div>
            <div className="h-8 w-8 rounded-full bg-[rgba(255,255,255,0.02)]"></div>
          </div>
        </div>
        <div>
          <h4 className="font-semibold text-[var(--text)]">Xizmatlar</h4>
          <ul className="mt-3 space-y-2">
            <li><a href="#services">AI Infografika</a></li>
            <li><a href="#services">Video Reklama</a></li>
            <li><a href="#services">Matn Yozish</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-[var(--text)]">Kompaniya</h4>
          <ul className="mt-3 space-y-2">
            <li><a href="#">Biz haqimizda</a></li>
            <li><a href="#">Hamkorlik</a></li>
            <li><a href="#">Blog</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-[var(--text)]">Yordam</h4>
          <ul className="mt-3 space-y-2">
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Kontakt</a></li>
            <li><a href="#">Telegram</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t pt-6 text-center text-sm text-[var(--muted)]">© {new Date().getFullYear()} YELKEN.AI — Barcha huquqlar himoyalangan.</div>
    </footer>
  )
}
