import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { messages } = body

    const token = process.env.HF_TOKEN
    if (!token) {
      return NextResponse.json({ error: 'HF_TOKEN topilmadi' }, { status: 500 })
    }

    const hasImage = messages.some((m: { role: string; content: unknown }) =>
      Array.isArray(m.content) && m.content.some((c: { type: string }) => c.type === 'image')
    )

    const hfMessages = messages.map((m: { role: string; content: unknown }) => {
      if (Array.isArray(m.content)) {
        const parts = m.content.map((c: { type: string; text?: string; source?: { data: string; media_type: string } }) => {
          if (c.type === 'text') return { type: 'text', text: c.text }
          if (c.type === 'image') return {
            type: 'image_url',
            image_url: { url: `data:${c.source?.media_type || 'image/jpeg'};base64,${c.source?.data || ''}` }
          }
          return { type: 'text', text: '' }
        })
        return { role: m.role === 'assistant' ? 'assistant' : 'user', content: parts }
      }
      return { role: m.role === 'assistant' ? 'assistant' : 'user', content: m.content }
    })

    const model = 'meta-llama/llama-3.3-70b-instruct'

    // novita does not support vision — strip images, keep only text parts
    const textOnlyMessages = hfMessages.map((m: { role: string; content: unknown }) => {
      if (Array.isArray(m.content)) {
        const textParts = (m.content as { type: string; text?: string }[])
          .filter(c => c.type === 'text')
          .map(c => c.text || '')
          .join(' ')
        return { role: m.role, content: textParts }
      }
      return m
    })

    const response = await fetch(
      'https://router.huggingface.co/novita/v3/openai/chat/completions',
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model,
          messages: textOnlyMessages,
          max_tokens: 4000,
          temperature: 0.7,
        }),
      }
    )

    const data = await response.json()
    console.log('HF response status:', response.status)
    console.log('HF response:', JSON.stringify(data).substring(0, 300))

    if (data.error) {
      return NextResponse.json({ error: data.error.message || String(data.error) }, { status: 500 })
    }

    const text = data.choices?.[0]?.message?.content || ''
    return NextResponse.json({ content: [{ type: 'text', text }] })

  } catch (error) {
    console.error('Route error:', error)
    return NextResponse.json({ error: String(error) }, { status: 500 })
  }
}
