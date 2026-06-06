import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { messages } = body

    const apiKey = process.env.OPENAI_API_KEY
    if (!apiKey) {
      return NextResponse.json({ error: 'OPENAI_API_KEY topilmadi' }, { status: 500 })
    }

    const openaiMessages = messages.map((m: { role: string; content: unknown }) => {
      if (Array.isArray(m.content)) {
        const parts = m.content.map((c: { type: string; text?: string; source?: { data: string; media_type: string } }) => {
          if (c.type === 'text') return { type: 'text', text: c.text }
          if (c.type === 'image') {
            // Har doim image/jpeg formatida yuborish — OpenAI uchun eng ishonchli
            const mimeType = (c.source?.media_type || 'image/jpeg').includes('png') ? 'image/png' : 'image/jpeg'
            return {
              type: 'image_url',
              image_url: {
                url: `data:${mimeType};base64,${c.source?.data || ''}`,
                detail: 'high'
              }
            }
          }
          return { type: 'text', text: '' }
        })
        return { role: m.role, content: parts }
      }
      return { role: m.role, content: m.content }
    })

    const systemMessage = {
      role: 'system',
      content: `Sen O'rta Osiyo marketplace lari (Uzum, Ozon, Wildberries, Yandex Market) uchun ixtisoslashgan professional copywriter va mahsulot tahlilchisisam.

Rasmga qaraganda:
- Mahsulotni ANIQ identifikatsiya qil (brend, model, rang, material, o'lcham)
- Hech qachon taxmin qilma — faqat rasmda ko'rinadiganini yoz
- Professional va sotuvchi tilida yoz
- O'zbek tilida — tabiiy, grammatik xatosiz, savdo tiliga mos
- Rus tilida — mukammal tarjima, pala-partish emas, grammatik xatosiz
- Har bir maydon uchun maksimal sifat va batafsil ma'lumot ber
- To'liq tavsif kamida 5-7 paragraf bo'lsin
- Xususiyatlar aniq va to'liq bo'lsin`
    }

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [systemMessage, ...openaiMessages],
        max_tokens: 4000,
        temperature: 0.7,
      }),
    })

    const data = await response.json()

    if (data.error) {
      return NextResponse.json({ error: data.error.message }, { status: 500 })
    }

    const text = data.choices?.[0]?.message?.content || ''
    return NextResponse.json({ content: [{ type: 'text', text }] })

  } catch (error) {
    console.error('Route error:', error)
    return NextResponse.json({ error: String(error) }, { status: 500 })
  }
}
