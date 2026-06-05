import React from 'react'

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-800 py-12 bg-slate-900/60">
      <div className="max-w-6xl mx-auto px-6 text-slate-400">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div>© {new Date().getFullYear()} YELKEN.AI — Barcha huquqlar himoyalangan.</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white">Biz haqimizda</a>
            <a href="#" className="hover:text-white">Hamkorlik</a>
            <a href="#" className="hover:text-white">Yordam</a>
            <a href="#" className="hover:text-white">Bog’lanish</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
