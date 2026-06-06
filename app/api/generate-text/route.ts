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
          if (c.type === 'image') return {
            type: 'image_url',
            image_url: {
              url: `data:${c.source?.media_type || 'image/jpeg'};base64,${c.source?.data || ''}`,
              detail: 'high'
            }
          }
          return { type: 'text', text: '' }
        })
        return { role: m.role, content: parts }
      }
      return { role: m.role, content: m.content }
    })

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: openaiMessages,
        max_tokens: 4000,
        temperature: 0.7,
      }),
    })

    const data = await response.json()
    console.log('OpenAI response status:', response.status)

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
