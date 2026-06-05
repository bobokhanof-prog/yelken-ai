import React from 'react'
import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="w-full border-b border-slate-800 bg-slate-900/60 backdrop-blur">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-blue-400 flex items-center justify-center text-white font-bold">YA</div>
          <span className="text-white font-semibold">YELKEN.AI</span>
        </Link>
        <div className="hidden md:flex items-center gap-6 text-slate-200">
          <a href="#services" className="hover:text-white">Xizmatlar</a>
          <a href="#how" className="hover:text-white">Qanday ishlaydi</a>
          <a href="#pricing" className="hover:text-white">Narxlar</a>
          <a href="#faq" className="hover:text-white">FAQ</a>
          <Link href="/login" className="hover:text-white">Kirish</Link>
        </div>
        <div className="hidden md:block">
          <Link href="/register" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-md">Bepul boshlash</Link>
        </div>
      </div>
    </nav>
  )
}
