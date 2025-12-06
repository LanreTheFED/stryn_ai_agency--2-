
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    const contactForm = await prisma.contactForm.create({
      data: {
        name: data.name,
        email: data.email,
        subject: data.subject || null,
        message: data.message,
        phone: data.phone || null,
        company: data.company || null,
        formType: data.formType || 'CONTACT',
        status: 'NEW'
      }
    })

    return NextResponse.json({ 
      success: true, 
      message: 'Contact form submitted successfully',
      id: contactForm.id 
    })
  } catch (error) {
    console.error('Contact API error:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to submit contact form' },
      { status: 500 }
    )
  }
}
