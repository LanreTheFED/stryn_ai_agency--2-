
import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { message, chatType, history } = await request.json()

    if (!message || !chatType) {
      return NextResponse.json({ error: 'Message and chatType are required' }, { status: 400 })
    }

    // Save user message to database
    await prisma.chatMessage.create({
      data: {
        userId: session.user.id,
        sessionId: `${session.user.id}-${chatType}-${Date.now()}`,
        role: 'user',
        content: message,
        chatType: chatType,
        messageType: 'text'
      }
    })

    // Prepare context based on chat type
    let systemPrompt = ''
    
    if (chatType === 'support') {
      systemPrompt = 'You are a helpful support representative for Stryn, an AI automation agency in Nigeria. Help users with technical questions, billing issues, and platform usage. Be professional, empathetic, and solution-oriented.'
    } else if (chatType === 'ai_bot') {
      systemPrompt = 'You are an AI automation expert assistant for Stryn users. Help them optimize their AI workflows, improve response times, increase conversions, and understand analytics. Provide practical, actionable advice specific to Nigerian business contexts.'
    } else if (chatType === 'agent') {
      systemPrompt = 'You are an AI agent management assistant. Help users configure, monitor, and optimize their deployed AI agents. Provide insights on performance metrics, workflow improvements, and troubleshooting.'
    }

    const messages = [
      { role: 'system', content: systemPrompt },
      ...history.map((msg: any) => ({
        role: msg.role,
        content: msg.content
      })),
      { role: 'user', content: message }
    ]

    // Call LLM API
    const response = await fetch('https://apps.abacus.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.ABACUSAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-4.1-mini',
        messages: messages,
        stream: true,
        max_tokens: 2000,
        temperature: 0.7
      })
    })

    if (!response.ok) {
      throw new Error('Failed to get AI response')
    }

    const reader = response.body?.getReader()
    const decoder = new TextDecoder()
    const encoder = new TextEncoder()

    let assistantResponse = ''

    const stream = new ReadableStream({
      async start(controller) {
        try {
          if (!reader) {
            controller.close()
            return
          }

          while (true) {
            const { done, value } = await reader.read()
            if (done) break

            const chunk = decoder.decode(value)
            const lines = chunk.split('\n')
            
            for (const line of lines) {
              if (line.startsWith('data: ')) {
                const data = line.slice(6)
                if (data === '[DONE]') {
                  // Save assistant response to database
                  await prisma.chatMessage.create({
                    data: {
                      userId: session.user.id,
                      sessionId: `${session.user.id}-${chatType}-${Date.now()}`,
                      role: 'assistant',
                      content: assistantResponse,
                      chatType: chatType,
                      messageType: 'text'
                    }
                  })
                  controller.close()
                  return
                }
                
                try {
                  const parsed = JSON.parse(data)
                  const content = parsed.choices?.[0]?.delta?.content || ''
                  if (content) {
                    assistantResponse += content
                    controller.enqueue(encoder.encode(content))
                  }
                } catch (e) {
                  // Skip invalid JSON
                }
              }
            }
          }
        } catch (error) {
          console.error('Stream error:', error)
          controller.error(error)
        } finally {
          controller.close()
        }
      }
    })

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    })

  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { error: 'Failed to process chat message' },
      { status: 500 }
    )
  }
}
