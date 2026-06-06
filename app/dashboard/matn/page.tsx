'use client'
import React, { useState, useRef } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

const platforms = [
  {
    id: 'uzum',
    name: 'Uzum Market',
    color: '#ff6a00',
    bilingual: true,
    lang: "O'zbek + Rus",
    limits: { title: 100, short: 300, full: 2000 },
  },
  {
    id: 'ozon',
    name: 'Ozon',
    color: '#005bff',
    bilingual: false,
    lang: 'Rus tili',
    limits: { title: 255, short: 500, full: 5000 },
  },
  {
    id: 'wildberries',
    name: 'Wildberries',
    color: '#cb11ab',
    bilingual: false,
    lang: 'Rus tili',
    limits: { title: 60, short: 200, full: 1000 },
  },
  {
    id: 'yandex',
    name: 'Yandex Market',
    color: '#fc3f1d',
    bilingual: true,
    lang: "O'zbek + Rus",
    limits: { title: 150, short: 300, full: 3000 },
  },
]

interface LangBlock {
  category: string
  title: string
  titleVariants: string[]
  shortDesc: string
  fullDesc: string
  features: string[]
  sizeGuide: string
  usageGuide: string
  sku: string
  dimensions: string
}

interface ResultData {
  uz?: LangBlock
  ru: LangBlock
}

export default function MatnYozishPage() {
  const router = useRouter()
  const [selectedPlatform, setSelectedPlatform] = useState(platforms[0])
  const [productName, setProductName] = useState('')
  const [image, setImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [result, setResult] = useState<ResultData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'uz' | 'ru'>('uz')
  const fileRef = useRef<HTMLInputElement>(null)

  // PNG, WEBP, GIF → JPEG ga normalize qilish (OpenAI uchun)
  function normalizeToJpeg(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onerror = reject
      reader.onload = () => {
        const img = new window.Image()
        img.onerror = reject
        img.onload = () => {
          const canvas = document.createElement('canvas')
          // Max 1024px — OpenAI uchun optimal o'lcham
          const MAX = 1024
          let { width, height } = img
          if (width > MAX || height > MAX) {
            if (width > height) { height = Math.round(height * MAX / width); width = MAX }
            else { width = Math.round(width * MAX / height); height = MAX }
          }
          canvas.width = width
          canvas.height = height
          const ctx = canvas.getContext('2d')!
          // Transparent background → oq (JPEG da transparency yo'q)
          ctx.fillStyle = '#ffffff'
          ctx.fillRect(0, 0, width, height)
          ctx.drawImage(img, 0, 0, width, height)
          resolve(canvas.toDataURL('image/jpeg', 0.92))
        }
        img.src = reader.result as string
      }
      reader.readAsDataURL(file)
    })
  }

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setImage(file)
    normalizeToJpeg(file)
      .then(dataUrl => setImagePreview(dataUrl))
      .catch(() => {
        // Fallback: original file ni o'qish
        const reader = new FileReader()
        reader.onload = () => setImagePreview(reader.result as string)
        reader.readAsDataURL(file)
      })
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (!file) return
    setImage(file)
    normalizeToJpeg(file)
      .then(dataUrl => setImagePreview(dataUrl))
      .catch(() => {
        const reader = new FileReader()
        reader.onload = () => setImagePreview(reader.result as string)
        reader.readAsDataURL(file)
      })
  }

  async function handleGenerate() {
    if (!image && !productName.trim()) {
      setError("Rasm yuklang yoki mahsulot nomini kiriting!")
      return
    }
    setError('')
    setLoading(true)
    setResult(null)

    const { data: { session } } = await supabase.auth.getSession()
    if (!session) { router.replace('/login'); return }

    const p = selectedPlatform
    const isBilingual = p.bilingual

    const jsonStructure = isBilingual ? `{
  "uz": {
    "category": "toifasi (o'zbekcha)",
    "title": "mahsulot nomi (o'zbekcha, max ${p.limits.title} belgi)",
    "titleVariants": ["qisqa variant", "o'rta variant", "uzun variant"],
    "shortDesc": "qisqa tavsif (o'zbekcha, max ${p.limits.short} belgi)",
    "fullDesc": "to'liq tavsif (o'zbekcha, max ${p.limits.full} belgi)",
    "features": ["xususiyat 1", "xususiyat 2", "xususiyat 3", "xususiyat 4", "xususiyat 5"],
    "sizeGuide": "o'lcham jadvali yoki Tegishli emas",
    "usageGuide": "foydalanish ko'rsatmasi (o'zbekcha)",
    "sku": "SKU-KOD",
    "dimensions": "150x80x10mm, 120g"
  },
  "ru": {
    "category": "категория (русский)",
    "title": "название (русский, max ${p.limits.title} символов)",
    "titleVariants": ["краткий вариант", "средний вариант", "длинный вариант"],
    "shortDesc": "краткое описание (русский, max ${p.limits.short} символов)",
    "fullDesc": "полное описание (русский, max ${p.limits.full} символов)",
    "features": ["характеристика 1", "характеристика 2", "характеристика 3", "характеристика 4", "характеристика 5"],
    "sizeGuide": "таблица размеров или Не применимо",
    "usageGuide": "инструкция по применению (русский)",
    "sku": "SKU-KOD",
    "dimensions": "150x80x10мм, 120г"
  }
}` : `{
  "ru": {
    "category": "категория",
    "title": "название (max ${p.limits.title} символов)",
    "titleVariants": ["краткий вариант", "средний вариант", "длинный вариант"],
    "shortDesc": "краткое описание (max ${p.limits.short} символов)",
    "fullDesc": "полное описание (max ${p.limits.full} символов)",
    "features": ["характеристика 1", "характеристика 2", "характеристика 3", "характеристика 4", "характеристика 5"],
    "sizeGuide": "таблица размеров или Не применимо",
    "usageGuide": "инструкция по применению",
    "sku": "SKU-KOD",
    "dimensions": "150x80x10мм, 120г"
  }
}`

    const prompt = `Sen O'rta Osiyo marketplace lari uchun ixtisoslashgan professional copywriter san. ${p.name} platformasi uchun yuqori sifatli mahsulot kartochkasi matnini yarat.

${productName.trim() ? `Mahsulot: ${productName}` : 'Rasmga qarab mahsulotni aniqla.'}

MUHIM TALABLAR:
1. Mahsulot nomi: max ${p.limits.title} belgi. Format: [Mahsulot turi] [Brend] [Model] [Asosiy xususiyat] [Rang/Material]. 3 ta variant yoz — qisqa, o'rta, to'liq.
2. Qisqa tavsif: max ${p.limits.short} belgi. Xaridorni darhol qiziqtiradigan, emotsional va foydali 3-4 ta jumladan iborat bo'lsin. Mahsulotning asosiy afzalliklarini, kim uchun mo'ljallanganini va nima uchun sotib olish kerakligini yoz.
3. To'liq tavsif: max ${p.limits.full} belgi. Batafsil, professional, SEO optimallashtirilgan. Mahsulot haqida hamma narsani yoz: foydalanish holatlari, afzalliklar, kimga mos, nima uchun boshqalardan yaxshi. Kamida 5-7 paragraf.
4. Xususiyatlar: AYNAN quyidagi formatda yoz (max 5 ta):
   Materiali: [qiymat]
   Ishlab chiqarilgan: [mamlakat]
   O'lchami: [qiymat]
   Rangi: [qiymat]
   Og'irligi: [qiymat]
   (mahsulotga qarab o'zgartir, mos xususiyatlarni tanlang)
5. O'lcham jadvali: kiyim/poyabzal bo'lsa to'ldiring, aks holda "Tegishli emas"
6. Foydalanish ko'rsatmasi: amaliy, qadamba-qadam, kamida 4-5 ta band
7. SKU: mahsulotga mos professional kod (masalan: CASE-IP15PRO-BLK-TPU-001)
8. O'lchamlar: qadoqdagi mm da (UzunlikxKenglikxBalandlik) va vazn gramm da

${isBilingual ? `TILLAR: O'zbekcha (lotin, grammatik xatosiz, tabiiy va professional) va Ruscha (kirill, mukammal tarjima, pala-partish emas, grammatik xatosiz) — ikkalasini to'liq yoz.` : `TIL: Faqat Ruscha (kirill, professional, grammatik xatosiz mukammal matn).`}

Faqat sof JSON formatda javob ber. Hech qanday izoh yoki markdown yozma:
${jsonStructure}`

    try {
      type ContentItem =
        | { type: 'text'; text: string }
        | { type: 'image'; source: { type: 'base64'; media_type: string; data: string } }

      const content: ContentItem[] = []

      if (image && imagePreview) {
        // imagePreview har doim canvas orqali JPEG ga normalize qilingan
        const base64 = imagePreview.split(',')[1]
        content.push({ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: base64 } })
      }
      content.push({ type: 'text', text: prompt })

      const response = await fetch('/api/generate-text', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          max_tokens: 4000,
          messages: [{ role: 'user', content }],
        }),
      })

      const data = await response.json()

      if (data.error) {
        setError(`API xatolik: ${typeof data.error === 'string' ? data.error : data.error.message || JSON.stringify(data.error)}`)
        setLoading(false)
        return
      }

      const text: string = data.content
        ?.map((i: { type: string; text?: string }) => i.text ?? '')
        .join('') ?? ''

      const clean = text.replace(/```json|```/g, '').trim()
      const parsed: ResultData = JSON.parse(clean)
      setResult(parsed)
      setActiveTab(isBilingual ? 'uz' : 'ru')
    } catch (error) {
      console.error('Client error:', error)
      setError("Xatolik: " + String(error))
    }
    setLoading(false)
  }

  function copyText(text: string, key: string) {
    navigator.clipboard.writeText(text)
    setCopied(key)
    setTimeout(() => setCopied(null), 2000)
  }

  function copyAll(data: LangBlock) {
    const text = [
      `KATEGORIYA: ${data.category}`,
      `\nNOM VARIANTLARI:\n${data.titleVariants.join('\n')}`,
      `\nQISQA TAVSIF:\n${data.shortDesc}`,
      `\nTO'LIQ TAVSIF:\n${data.fullDesc}`,
      `\nXUSUSIYATLAR:\n${data.features.join('\n')}`,
      `\nO'LCHAM JADVALI:\n${data.sizeGuide}`,
      `\nFOYDALANISH:\n${data.usageGuide}`,
      `\nSKU: ${data.sku}`,
      `O'LCHAM VA VAZN: ${data.dimensions}`,
    ].join('\n')
    copyText(text, 'all')
  }

  const isBilingual = selectedPlatform.bilingual
  const activeData: LangBlock | undefined = result
    ? (activeTab === 'uz' ? result.uz : result.ru)
    : undefined
  const limit = selectedPlatform.limits

  return (
    <div className="min-h-screen flex" style={{ background: '#03030a', color: '#f1f1ff', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>

      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 flex-col border-r border-slate-800 bg-slate-950/90 flex-shrink-0">
        <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-800">
          <Link href="/" className="flex items-center gap-3">
            <span className="text-2xl">⛵</span>
            <span className="font-bold text-lg" style={{background:'linear-gradient(90deg,#818cf8,#38bdf8)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>YELKEN.AI</span>
          </Link>
        </div>
        <nav className="flex-1 px-3 py-6 space-y-1">
          <p className="px-3 mb-3 text-xs font-semibold text-slate-500 uppercase tracking-widest">Menyu</p>
          <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-400 hover:text-white hover:bg-slate-800/60 transition-all"><span>▣</span>Mening sahifam</Link>
          <div className="pt-4">
            <p className="px-3 mb-3 text-xs font-semibold text-slate-500 uppercase tracking-widest">Xizmatlar</p>
            <Link href="/dashboard/infografika" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-400 hover:text-white hover:bg-slate-800/60 transition-all"><span>🖼️</span>AI Infografika</Link>
            <Link href="/dashboard/matn" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium bg-indigo-600/20 text-indigo-300 ring-1 ring-indigo-500/30"><span>✍️</span>Matn Yozish</Link>
            {['🎬 Video Reklama','🎙️ Ovoz Sintezi','🎨 Brend Kit','📊 Raqobat Tahlili'].map(s=>(<button key={s} disabled className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-600 cursor-not-allowed">{s}</button>))}
          </div>
        </nav>
        <div className="px-3 py-4 border-t border-slate-800">
          <Link href="/dashboard" className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-slate-400 hover:text-white hover:bg-slate-800/60 transition">← Orqaga</Link>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">

      {/* Header */}
      <div style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', background: 'rgba(3,3,10,0.9)', backdropFilter: 'blur(20px)', padding: '14px 24px', display: 'flex', alignItems: 'center', gap: 16, position: 'sticky', top: 0, zIndex: 10 }}>
        <Link href="/dashboard" style={{ color: 'rgba(241,241,255,0.4)', textDecoration: 'none', fontSize: 13 }}>← Orqaga</Link>
        <div style={{ width: 1, height: 20, background: 'rgba(255,255,255,0.1)' }} />
        <div style={{ width: 32, height: 32, borderRadius: 10, background: 'linear-gradient(135deg, #fb923c, #f59e0b)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>✍️</div>
        <div>
          <p style={{ fontSize: 14, fontWeight: 700, margin: 0 }}>Matn Yozish</p>
          <p style={{ fontSize: 11, color: 'rgba(241,241,255,0.4)', margin: 0 }}>AI rasm tahlili asosida professional kartochka matni</p>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '24px', display: 'grid', gridTemplateColumns: '380px 1fr', gap: 24, alignItems: 'start' }}>

        {/* LEFT PANEL */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

          {/* Platform selector */}
          <div style={{ background: '#070710', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, padding: 18 }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: 'rgba(241,241,255,0.35)', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 12, margin: '0 0 12px' }}>Platforma tanlang</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {platforms.map((p) => (
                <button key={p.id} onClick={() => { setSelectedPlatform(p); setResult(null) }}
                  style={{
                    padding: '10px 12px', borderRadius: 10, cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left',
                    border: selectedPlatform.id === p.id ? `1px solid ${p.color}55` : '1px solid rgba(255,255,255,0.07)',
                    background: selectedPlatform.id === p.id ? `${p.color}18` : 'rgba(255,255,255,0.02)',
                    color: selectedPlatform.id === p.id ? p.color : 'rgba(241,241,255,0.45)',
                    fontWeight: 600, fontSize: 13, transition: 'all 0.2s',
                  }}>
                  <span style={{ display: 'block' }}>{p.name}</span>
                  <span style={{ fontSize: 10, opacity: 0.65, fontWeight: 400 }}>{p.lang}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Image upload */}
          <div style={{ background: '#070710', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, padding: 18 }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: 'rgba(241,241,255,0.35)', textTransform: 'uppercase', letterSpacing: '0.12em', margin: '0 0 12px' }}>Mahsulot rasmi</p>
            {imagePreview ? (
              <div style={{ position: 'relative' }}>
                <img src={imagePreview} alt="preview" style={{ width: '100%', borderRadius: 12, objectFit: 'cover', maxHeight: 220, display: 'block' }} />
                <button onClick={() => { setImage(null); setImagePreview(null) }}
                  style={{ position: 'absolute', top: 8, right: 8, width: 28, height: 28, borderRadius: '50%', background: 'rgba(0,0,0,0.75)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', cursor: 'pointer', fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', lineHeight: 1 }}>
                  ✕
                </button>
              </div>
            ) : (
              <div onClick={() => fileRef.current?.click()} onDrop={handleDrop} onDragOver={(e) => e.preventDefault()}
                style={{ border: '2px dashed rgba(129,140,248,0.2)', borderRadius: 12, padding: '28px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, cursor: 'pointer', textAlign: 'center' }}>
                <span style={{ fontSize: 32 }}>📸</span>
                <p style={{ fontSize: 13, fontWeight: 600, color: 'rgba(241,241,255,0.55)', margin: 0 }}>Rasm yuklang</p>
                <p style={{ fontSize: 11, color: 'rgba(241,241,255,0.25)', margin: 0 }}>Sudrab tashlang yoki bosing • JPG, PNG, WEBP</p>
              </div>
            )}
            <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={handleImageChange} style={{ display: 'none' }} />
          </div>

          {/* Optional product name */}
          <div style={{ background: '#070710', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, padding: 18 }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: 'rgba(241,241,255,0.35)', textTransform: 'uppercase', letterSpacing: '0.12em', margin: '0 0 12px' }}>
              Mahsulot nomi <span style={{ color: 'rgba(241,241,255,0.2)', fontWeight: 400, fontSize: 10, textTransform: 'none' }}>(ixtiyoriy)</span>
            </p>
            <input value={productName} onChange={e => setProductName(e.target.value)}
              placeholder="Masalan: iPhone 15 Pro chexol"
              style={{ width: '100%', boxSizing: 'border-box', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, padding: '11px 14px', fontSize: 14, color: '#f1f1ff', outline: 'none', fontFamily: 'inherit', transition: 'border-color 0.2s, box-shadow 0.2s' }}
              onFocus={e => { e.target.style.borderColor = 'rgba(129,140,248,0.5)'; e.target.style.boxShadow = '0 0 0 3px rgba(129,140,248,0.07)' }}
              onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.boxShadow = 'none' }}
            />
          </div>

          {error && (
            <div style={{ borderRadius: 12, background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', padding: '12px 16px', fontSize: 13, color: '#f87171' }}>
              ⚠️ {error}
            </div>
          )}

          <button onClick={handleGenerate} disabled={loading}
            style={{ height: 50, borderRadius: 14, border: 'none', cursor: loading ? 'not-allowed' : 'pointer', background: loading ? 'rgba(255,255,255,0.06)' : 'linear-gradient(135deg, #818cf8, #38bdf8)', color: loading ? 'rgba(241,241,255,0.4)' : '#fff', fontSize: 15, fontWeight: 700, fontFamily: 'inherit', boxShadow: loading ? 'none' : '0 4px 20px rgba(129,140,248,0.3)', transition: 'all 0.2s' }}>
            {loading ? '⏳ AI tahlil qilmoqda...' : '✨ Matn yaratish'}
          </button>
        </div>

        {/* RIGHT PANEL */}
        <div>
          {!result && !loading && (
            <div style={{ background: '#070710', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 520, textAlign: 'center', gap: 14, padding: 40 }}>
              <span style={{ fontSize: 52 }}>✍️</span>
              <p style={{ fontWeight: 700, fontSize: 17, color: '#f1f1ff', margin: 0 }}>Natija bu yerda chiqadi</p>
              <p style={{ fontSize: 13, color: 'rgba(241,241,255,0.35)', margin: 0, maxWidth: 280, lineHeight: 1.6 }}>Rasm yuklang, platforma tanlang va &quot;Matn yaratish&quot; tugmasini bosing</p>
            </div>
          )}

          {loading && (
            <div style={{ background: '#070710', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 520, textAlign: 'center', gap: 18, padding: 40 }}>
              <div style={{ width: 48, height: 48, borderRadius: '50%', border: '3px solid rgba(129,140,248,0.15)', borderTop: '3px solid #818cf8', animation: 'spin 1s linear infinite' }} />
              <div>
                <p style={{ fontWeight: 600, color: '#f1f1ff', margin: '0 0 6px' }}>Rasmni tahlil qilmoqda...</p>
                <p style={{ fontSize: 13, color: 'rgba(241,241,255,0.4)', margin: 0 }}>{selectedPlatform.name} uchun professional matn yaratilmoqda</p>
              </div>
            </div>
          )}

          {result && activeData && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

              {/* Language tabs */}
              {isBilingual && (
                <div style={{ display: 'flex', gap: 4, background: '#070710', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 12, padding: 4 }}>
                  {(['uz', 'ru'] as const).map(tab => (
                    <button key={tab} onClick={() => setActiveTab(tab)}
                      style={{ flex: 1, padding: '9px', borderRadius: 9, border: 'none', cursor: 'pointer', fontFamily: 'inherit', background: activeTab === tab ? 'rgba(129,140,248,0.15)' : 'transparent', color: activeTab === tab ? '#818cf8' : 'rgba(241,241,255,0.4)', fontWeight: 600, fontSize: 13, transition: 'all 0.2s' }}>
                      {tab === 'uz' ? "🇺🇿 O'zbekcha" : '🇷🇺 Русский'}
                    </button>
                  ))}
                </div>
              )}

              {/* Category */}
              <CopyCard label="Toifa / Категория" text={activeData.category} cardKey="cat" copied={copied} onCopy={copyText} color={selectedPlatform.color} />

              {/* Title variants */}
              <div style={{ background: '#070710', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 14, padding: 16 }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: 'rgba(241,241,255,0.35)', textTransform: 'uppercase', letterSpacing: '0.1em', margin: '0 0 12px' }}>Mahsulot nomi — {limit.title} belgi limit</p>
                {activeData.titleVariants.map((v, i) => (
                  <div key={i} style={{ paddingBottom: i < 2 ? 12 : 0, marginBottom: i < 2 ? 12 : 0, borderBottom: i < 2 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                      <div style={{ flex: 1 }}>
                        <span style={{ fontSize: 10, color: 'rgba(241,241,255,0.25)', display: 'block', marginBottom: 4 }}>Variant {i + 1} • {v.length} belgi</span>
                        <p style={{ fontSize: 13, color: '#f1f1ff', margin: 0, lineHeight: 1.55 }}>{v}</p>
                      </div>
                      <button onClick={() => copyText(v, `tv${i}`)} style={{ fontSize: 11, color: copied === `tv${i}` ? '#34d399' : 'rgba(241,241,255,0.3)', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit', flexShrink: 0, fontWeight: 600 }}>
                        {copied === `tv${i}` ? '✓' : 'Nusxa'}
                      </button>
                    </div>
                    <div style={{ marginTop: 6, height: 2, background: 'rgba(255,255,255,0.05)', borderRadius: 100 }}>
                      <div style={{ height: '100%', width: `${Math.min((v.length / limit.title) * 100, 100)}%`, background: v.length > limit.title ? '#f87171' : selectedPlatform.color, borderRadius: 100, transition: 'width 0.4s' }} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Short desc */}
              <CopyCard label="Qisqa tavsif" text={activeData.shortDesc} cardKey="short" copied={copied} onCopy={copyText} color={selectedPlatform.color} limit={limit.short} />

              {/* Full desc */}
              <CopyCard label="To'liq tavsif" text={activeData.fullDesc} cardKey="full" copied={copied} onCopy={copyText} color={selectedPlatform.color} limit={limit.full} />

              {/* Features */}
              <div style={{ background: '#070710', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 14, padding: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: 'rgba(241,241,255,0.35)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Xususiyatlar</span>
                  <button onClick={() => copyText(activeData.features.join('\n'), 'feats')} style={{ fontSize: 11, color: copied === 'feats' ? '#34d399' : 'rgba(241,241,255,0.3)', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontWeight: 600 }}>
                    {copied === 'feats' ? '✓ Nusxalandi' : 'Hammasini nusxalash'}
                  </button>
                </div>
                {activeData.features.map((f, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, padding: '7px 0', borderBottom: i < activeData.features.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
                    <div style={{ display: 'flex', gap: 8, flex: 1 }}>
                      <span style={{ color: selectedPlatform.color, flexShrink: 0 }}>•</span>
                      <span style={{ fontSize: 13, color: 'rgba(241,241,255,0.75)', lineHeight: 1.5 }}>{f}</span>
                    </div>
                    <button onClick={() => copyText(f, `f${i}`)} style={{ fontSize: 11, color: copied === `f${i}` ? '#34d399' : 'rgba(241,241,255,0.25)', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit', flexShrink: 0 }}>
                      {copied === `f${i}` ? '✓' : 'Nusxa'}
                    </button>
                  </div>
                ))}
              </div>

              {/* Size guide */}
              <CopyCard label="O'lcham jadvali" text={activeData.sizeGuide} cardKey="size" copied={copied} onCopy={copyText} color={selectedPlatform.color} />

              {/* Usage guide */}
              <CopyCard label="Foydalanish ko'rsatmasi" text={activeData.usageGuide} cardKey="usage" copied={copied} onCopy={copyText} color={selectedPlatform.color} />

              {/* SKU + Dimensions */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <CopyCard label="SKU" text={activeData.sku} cardKey="sku" copied={copied} onCopy={copyText} color={selectedPlatform.color} />
                <CopyCard label="O'lcham va vazn" text={activeData.dimensions} cardKey="dim" copied={copied} onCopy={copyText} color={selectedPlatform.color} />
              </div>

              {/* Copy all + Regenerate */}
              <button onClick={() => copyAll(activeData)}
                style={{ height: 48, borderRadius: 12, border: `1px solid ${selectedPlatform.color}40`, background: `${selectedPlatform.color}12`, color: selectedPlatform.color, fontSize: 14, fontWeight: 700, fontFamily: 'inherit', cursor: 'pointer', transition: 'all 0.2s' }}>
                {copied === 'all' ? '✓ Hammasi nusxalandi!' : '📋 Hammasini nusxalash'}
              </button>

              <button onClick={handleGenerate}
                style={{ height: 42, borderRadius: 12, border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.03)', color: 'rgba(241,241,255,0.45)', fontSize: 13, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer' }}>
                🔄 Qayta yaratish
              </button>
            </div>
          )}
        </div>
      </div>
      </div>
    </div>
  )
}

function CopyCard({ label, text, cardKey, copied, onCopy, color, limit }: {
  label: string
  text: string
  cardKey: string
  copied: string | null
  onCopy: (text: string, key: string) => void
  color: string
  limit?: number
}) {
  const len = text.length
  const pct = limit ? Math.min((len / limit) * 100, 100) : 0
  const over = limit ? len > limit : false

  return (
    <div style={{ background: '#070710', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 14, padding: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: 'rgba(241,241,255,0.35)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{label}</span>
        <button onClick={() => onCopy(text, cardKey)} style={{ fontSize: 12, color: copied === cardKey ? '#34d399' : 'rgba(241,241,255,0.3)', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontWeight: 600 }}>
          {copied === cardKey ? '✓ Nusxalandi' : 'Nusxalash'}
        </button>
      </div>
      <p style={{ fontSize: 13, color: '#f1f1ff', lineHeight: 1.65, margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{text}</p>
      {limit && (
        <div style={{ marginTop: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
            <span style={{ fontSize: 10, color: over ? '#f87171' : 'rgba(241,241,255,0.3)' }}>{len} belgi{over ? ' — LIMIT OSHDI!' : ''}</span>
            <span style={{ fontSize: 10, color: 'rgba(241,241,255,0.25)' }}>max {limit}</span>
          </div>
          <div style={{ height: 2, background: 'rgba(255,255,255,0.06)', borderRadius: 100 }}>
            <div style={{ height: '100%', width: `${pct}%`, background: over ? '#f87171' : color, borderRadius: 100, transition: 'width 0.4s' }} />
          </div>
        </div>
      )}
    </div>
  )
}
