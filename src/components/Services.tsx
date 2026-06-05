import React from 'react'

const services = [
  { icon: "🖼️", title: "AI Infografika", desc: "Brend hikoyangiz uchun tezkor va professional infografikalar yarating.", badge: "Mashhur" },
  { icon: "🎬", title: "Video Reklama", desc: "Qisqa format videolar bilan mahsulotingizni jonlantiring.", badge: "Yangi" },
  { icon: "✍️", title: "Matn Yozish", desc: "Sotuvga yo’naltirilgan sarlavha va tavsiflar yarating.", badge: "Beta" },
  { icon: "🎙️", title: "Ovoz Sintezi", desc: "Mahsulot videolari va taqdimotlar uchun tabiiy ovozli narratsiya.", badge: "Tez kunda" },
  { icon: "🎨", title: "Brend Kit", desc: "Mahalliy bozorga mos brend identifikatsiyasi va uslub qo’llanmasi.", badge: "Pro" },
  { icon: "📊", title: "Raqobat Tahlili", desc: "Bozorni o’rganib, raqobatchilaringizni tezda tahlil qiling.", badge: "Mashhur" },
]

export default function Services() {
  return (
    <section id="services" className="max-w-7xl mx-auto px-6 py-24">
      <h2 className="text-4xl heading font-bold text-white mb-12">Xizmatlar</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <div
            key={service.title}
            className="min-h-[280px] flex flex-col justify-between rounded-3xl border border-slate-700 bg-slate-900/70 p-8 shadow-lg shadow-slate-900/30 transition hover:-translate-y-1 hover:border-primary hover:bg-slate-800/90"
          >
            <div>
              <div className="text-4xl">{service.icon}</div>
              <h3 className="mt-6 text-xl font-semibold text-white">{service.title}</h3>
              <p className="mt-3 text-slate-400 leading-7">{service.desc}</p>
            </div>
            <div className="mt-6 inline-flex items-center rounded-full bg-slate-800 px-3 py-1 text-sm font-medium text-slate-200 ring-1 ring-slate-700">
              {service.badge}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
