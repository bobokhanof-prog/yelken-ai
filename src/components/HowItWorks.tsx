import React from 'react'

const steps = [
  { icon: "📤", title: "Rasm yuklang", desc: "Mahsulotingiz uchun yuqori sifatli rasm va fotosuratlarni yuklang." },
  { icon: "🎨", title: "Uslub tanlang", desc: "Minimal, zamonaviy yoki klassik uslub bo’yicha tanlov qiling." },
  { icon: "⚡", title: "AI ishga tushadi", desc: "Sun’iy intellekt sizga avtomatik tavsiyalar yaratadi." },
  { icon: "🚀", title: "Yuklab oling", desc: "Tayyor kontentni tezda yuklab oling va bozorga joylashtiring." },
]

export default function HowItWorks() {
  return (
    <section id="how" className="max-w-7xl mx-auto px-6 py-24">
      <h2 className="text-4xl heading font-bold text-white mb-12">Qanday ishlaydi</h2>
      <div className="relative">
        <div className="hidden lg:block absolute left-0 right-0 top-24 h-px bg-slate-700" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div key={step.title} className="relative rounded-3xl border border-slate-700 bg-slate-900/80 p-8 text-center shadow-lg shadow-slate-900/30">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-800 text-2xl">{step.icon}</div>
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-sm font-semibold text-black">{index + 1}</div>
              <h3 className="text-lg font-semibold text-white">{step.title}</h3>
              <p className="mt-3 text-slate-400 leading-7">{step.desc}</p>
              <div className="mt-6 inline-flex rounded-full bg-slate-800 px-3 py-1 text-sm font-medium text-slate-200 ring-1 ring-slate-700">
                {index === 0 && 'Mashhur'}
                {index === 1 && 'Yangi'}
                {index === 2 && 'Beta'}
                {index === 3 && 'Tez kunda'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
