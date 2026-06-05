"use client"
import React, { useEffect } from 'react'
import Link from 'next/link'

export default function Hero() {
  useEffect(() => {
    // simple reveal on mount
    const els = document.querySelectorAll('.reveal')
    setTimeout(() => els.forEach((el) => el.classList.add('show')), 120)
  }, [])

  return (
    <section className="min-h-[72vh] flex items-center" style={{ background: '#03030a' }}>
      <div className="max-w-7xl mx-auto w-full px-6 py-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left: heading + buttons */}
        <div className="space-y-6 reveal">
          <h1 className="heading text-5xl md:text-6xl font-extrabold leading-tight gradient-text">Kontentingiz shamolday<br/>uchib ketsin</h1>
          <p className="text-lg text-slate-300 max-w-xl">O’zbek bozoridagi sotuvchilar uchun AI yordamida mahsulot tavsiyalari, sifatli matnlar va reklama kontentlari — sotuvni oshirish uchun optimallashtirilgan.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/register" className="inline-flex h-12 items-center justify-center rounded-md px-6 text-sm font-medium text-black bg-primary hover:opacity-95">Bepul boshlash</Link>
            <a href="#how" className="inline-flex h-12 items-center justify-center rounded-md border border-slate-700 bg-slate-900/80 px-6 text-sm font-medium text-slate-200 hover:bg-slate-800">Demo ko’rish</a>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            {['Uzum Market','Ozon.uz','Wildberries','Instagram','Telegram'].map((platform) => (
              <span key={platform} className="rounded-full border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs text-slate-200">{platform}</span>
            ))}
          </div>
          <p className="mt-4 text-sm text-slate-400">Kredit karta shart emas · Birinchi 5 ta bepul</p>
        </div>

        {/* Right: floating cards */}
        <div className="relative h-72 md:h-96 flex items-center justify-center">
          <div className="absolute top-6 right-12 w-44 p-4 rounded-xl float-card shadow-lg animate-float">
            <div className="text-xs text-slate-400">Tashriflar</div>
            <div className="mt-2 text-xl font-semibold">+32k</div>
            <div className="text-sm text-slate-500">so'nggi 30 kunda</div>
          </div>

          <div className="absolute top-28 right-48 w-48 p-5 rounded-2xl float-card shadow-2xl animate-[float_5s_ease-in-out_infinite]">
            <div className="text-xs text-slate-400">Konversiya</div>
            <div className="mt-2 text-2xl font-semibold">4.8%</div>
            <div className="text-sm text-slate-500">AI yordamida</div>
          </div>

          <div className="absolute bottom-8 right-24 w-40 p-4 rounded-lg float-card shadow-lg animate-float">
            <div className="text-xs text-slate-400">O'rtacha buyurtma</div>
            <div className="mt-2 text-xl font-semibold">199k</div>
            <div className="text-sm text-slate-500">so'm</div>
          </div>

          {/* subtle background geometric */}
          <div className="absolute inset-0 rounded-3xl border border-slate-800" />
        </div>
      </div>
    </section>
  )
}
