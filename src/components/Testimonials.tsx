import React from 'react'

const items = [
  { name: "Nilufar", text: "YELKEN.AI yordamida sotuvlarim oshdi — mahsulotlarim aniqroq va jalb etuvchi bo’ldi.", platform: "Uzum" },
  { name: "Javlon", text: "Narx takliflari va tavsiyalar juda foydali. Bozorda raqobatbardosh bo’ldim.", platform: "Ozon" },
  { name: "Jasur Toshmatov", text: "Business tarifida 3 ta do’konim uchun ishlatayman. API orqali avtomatlashtirgandan keyin hech narsa qo’lda qilmayapman!", platform: "Wildberries" },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="max-w-7xl mx-auto px-6 py-24">
      <h2 className="text-4xl heading font-bold text-white mb-12">Mijozlar fikri</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((t) => (
          <div key={t.name} className="p-6 bg-slate-800/60 rounded-3xl border border-slate-700 reveal">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm text-amber-300">★★★★★</div>
              <span className="rounded-full bg-slate-900 px-3 py-1 text-xs text-slate-200 ring-1 ring-slate-700">{t.platform}</span>
            </div>
            <p className="mt-5 text-slate-200 leading-7">“{t.text}”</p>
            <div className="mt-6 font-semibold text-indigo-200">— {t.name}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
