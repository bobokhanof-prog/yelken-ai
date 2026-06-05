import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.REMOVE_BG_API_KEY
    if (!apiKey || apiKey === 'your-remove-bg-api-key-here') {
      return NextResponse.json(
        { error: 'REMOVE_BG_API_KEY sozlanmagan. remove.bg/api dan bepul kalit oling.' },
        { status: 500 }
      )
    }

    const { imageDataUrl } = await req.json()
    if (!imageDataUrl) {
      return NextResponse.json({ error: 'imageDataUrl required' }, { status: 400 })
    }

    // Strip data URL prefix and get base64
    const base64 = imageDataUrl.replace(/^data:image\/\w+;base64,/, '')

    const formData = new FormData()
    formData.append('image_file_b64', base64)
    formData.append('size', 'auto')
    formData.append('format', 'png')   // always PNG for transparency

    const res = await fetch('https://api.remove.bg/v1.0/removebg', {
      method: 'POST',
      headers: { 'X-Api-Key': apiKey },
      body: formData,
    })

    if (!res.ok) {
      const text = await res.text().catch(() => '')
      console.error('remove.bg error', res.status, text.slice(0, 200))
      if (res.status === 402) {
        return NextResponse.json(
          { error: "remove.bg bepul limitingiz tugagan (50/oy). remove.bg/dashboard da tekshiring." },
          { status: 402 }
        )
      }
      if (res.status === 403) {
        return NextResponse.json(
          { error: "remove.bg API kaliti noto'g'ri. .env.local faylini tekshiring." },
          { status: 403 }
        )
      }
      return NextResponse.json(
        { error: `remove.bg xatosi: ${res.status}` },
        { status: 500 }
      )
    }

    const buffer = await res.arrayBuffer()
    const resultBase64 = Buffer.from(buffer).toString('base64')
    return NextResponse.json({ dataUrl: `data:image/png;base64,${resultBase64}` })
  } catch (err: unknown) {
    console.error('remove-bg route error:', err)
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Noma\'lum xato' },
      { status: 500 }
    )
  }
}
