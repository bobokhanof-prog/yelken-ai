import React from 'react'

const faqs = [
  { q: "Qanday qilib boshlayman?", a: "Ro’yxatdan o’ting, e’lonlaringizni ulang yoki ma’lumot yuboring, Sun’iy intellekt tavsiyalarini qo’llang." },
  { q: "To’lov qanday amalga oshiriladi?", a: "Oylik obuna orqali to’lanadi — karta orqali yoki mahalliy usullar." },
  { q: "Madaniy va til moslashuvi bormi?", a: "Ha — barcha tavsiyalar O’zbek tilida va mahalliy bozorga mos." },
  { q: "Dasturlash bilimi kerakmi?", a: "Umuman kerak emas." },
  { q: "Bepul sinab ko’rish mumkinmi?", a: "Ha, birinchi 5 ta bepul." },
  { q: "Obunani bekor qilish mumkinmi?", a: "Ha, istalgan vaqt." },
]
export default function FAQ() {
  return (
    <section id="faq" className="max-w-7xl mx-auto px-6 py-24">
      <h2 className="text-4xl heading font-bold text-white mb-12">Savollar</h2>
      <div className="space-y-4">
        {faqs.map((f) => (
          <details key={f.q} className="p-4 bg-slate-800/60 rounded-lg border border-slate-700 reveal">
            <summary className="font-semibold text-indigo-200">{f.q}</summary>
            <p className="mt-2 text-slate-300">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
