import React from 'react'

const plans = [
  { name: "Starter", price: "29 000 so'm", features: ["20 ta infografika/oy", "10 ta shablon", "PNG yuklab olish"], action: "Boshlash" },
  { name: "Pro", price: "79 000 so'm", features: ["Cheksiz infografika", "Video yaratish", "Matn yozish", "Prioritet support"], action: "Pro boshlash" },
  { name: "Business", price: "199 000 so'm", features: ["5 ta do'kon", "API kirish", "Ovoz sintezi", "Shaxsiy menejer"], action: "Business boshlash" },
]

export default function Pricing() {
  return (
    <section id="pricing" className="max-w-7xl mx-auto px-6 py-24">
      <h2 className="text-4xl heading font-bold text-white mb-12">Narxlar</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((p, idx) => (
          <div
            key={p.name}
            className={`relative overflow-hidden rounded-3xl border p-6 ${idx === 1 ? 'border-transparent bg-slate-900/80 shadow-2xl' : 'border-slate-700 bg-slate-900/70'}`}>
            {idx === 1 && (
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary to-secondary" />
            )}
            <h3 className="mt-4 text-xl font-semibold text-indigo-200">{p.name}</h3>
            <div className="mt-4 text-3xl font-extrabold text-white">{p.price}</div>
            <ul className="mt-6 space-y-3 text-slate-300">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-3"><span className="mt-1 text-primary">*</span><span>{f}</span></li>
              ))}
            </ul>
            <div className="mt-8">
              <a href="#signup" className="inline-flex h-12 w-full items-center justify-center rounded-md bg-primary text-black transition hover:opacity-95">{p.action}</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
