
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    const session = await getServerSession(authOptions)

    const consultationRequest = await prisma.consultationRequest.create({
      data: {
        userId: session?.user?.id || null,
        name: data.name,
        email: data.email,
        phone: data.phone || null,
        businessType: data.businessType,
        companyName: data.companyName || null,
        teamSize: data.teamSize,
        monthlyRevenue: data.monthlyRevenue,
        currentChallenges: data.currentChallenges,
        automationGoals: data.automationGoals,
        preferredTime: data.preferredTime || null,
        message: data.message || null,
        status: 'PENDING'
      }
    })

    return NextResponse.json({ 
      success: true, 
      message: 'Consultation request submitted successfully',
      id: consultationRequest.id 
    })
  } catch (error) {
    console.error('Consultation API error:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to submit consultation request' },
      { status: 500 }
    )
  }
}
