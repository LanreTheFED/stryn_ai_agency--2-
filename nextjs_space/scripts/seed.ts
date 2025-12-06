
import { PrismaClient } from '@prisma/client'
import bcryptjs from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // Create default test user (admin)
  const adminPassword = await bcryptjs.hash('johndoe123', 12)
  const testUser = await prisma.user.upsert({
    where: { email: 'john@doe.com' },
    update: {},
    create: {
      email: 'john@doe.com',
      password: adminPassword,
      name: 'John Doe',
      businessType: 'Consulting',
      companyName: 'Test Company',
      role: 'USER'
    }
  })
  console.log('✅ Created test user:', testUser.email)

  // Create sample test user
  const samplePassword = await bcryptjs.hash('stryn123', 12)
  const sampleUser = await prisma.user.upsert({
    where: { email: 'test@stryn.ai' },
    update: {},
    create: {
      email: 'test@stryn.ai',
      password: samplePassword,
      name: 'Test User',
      businessType: 'E-commerce',
      companyName: 'Sample Business',
      role: 'USER'
    }
  })
  console.log('✅ Created sample user:', sampleUser.email)

  // Create sample consultation requests
  const consultationRequests = [
    {
      name: 'Adebayo Okafor',
      email: 'adebayo@phonelagos.com',
      businessType: 'Phone Vendor',
      companyName: 'PhoneHub Lagos',
      teamSize: '2-5 People',
      monthlyRevenue: '₦1M - ₦5M',
      currentChallenges: 'Losing leads because I cannot respond to WhatsApp messages fast enough, especially during busy periods.',
      automationGoals: 'I want to automate initial responses and lead capture so I never miss potential customers.',
      status: 'PENDING'
    },
    {
      name: 'Chioma Nwosu',
      email: 'chioma@glowskin.ng',
      businessType: 'Skincare/Beauty',
      companyName: 'GlowSkin Beauty',
      teamSize: 'Just Me',
      monthlyRevenue: '₦500k - ₦1M',
      currentChallenges: 'Spending too much time answering the same product questions over and over.',
      automationGoals: 'Automate product information sharing and appointment booking for consultations.',
      status: 'PENDING'
    }
  ]

  // Check if consultation requests already exist before creating
  const existingConsultations = await prisma.consultationRequest.count()
  if (existingConsultations === 0) {
    for (const request of consultationRequests) {
      await prisma.consultationRequest.create({
        data: request
      })
    }
    console.log('✅ Created sample consultation requests')
  } else {
    console.log('ℹ️  Consultation requests already exist, skipping...')
  }

  // Create sample contact form submissions
  const contactForms = [
    {
      name: 'Ibrahim Hassan',
      email: 'ibrahim@hassanproperties.com',
      subject: 'Real Estate Automation Inquiry',
      message: 'I want to automate property inquiries and viewing bookings. How can Stryn help?',
      company: 'Hassan Properties',
      formType: 'CONTACT' as const,
      status: 'NEW'
    },
    {
      name: 'Funmi Adebola',
      email: 'funmi@consultpro.ng',
      subject: 'Demo Request',
      message: 'Please schedule a demo to show how AI can help manage client communications.',
      company: 'ConsultPro Nigeria',
      formType: 'DEMO' as const,
      status: 'NEW'
    }
  ]

  const existingContactForms = await prisma.contactForm.count()
  if (existingContactForms === 0) {
    for (const form of contactForms) {
      await prisma.contactForm.create({
        data: form
      })
    }
    console.log('✅ Created sample contact forms')
  } else {
    console.log('ℹ️  Contact forms already exist, skipping...')
  }

  // Create sample metrics data for the test user
  const today = new Date()
  const metricsData = [
    {
      userId: testUser.id,
      date: today,
      newLeads: 45,
      qualifiedLeads: 32,
      convertedLeads: 12,
      conversionRate: 26.7
    }
  ]

  for (const metrics of metricsData) {
    await prisma.leadMetrics.upsert({
      where: {
        userId_date: {
          userId: metrics.userId,
          date: metrics.date
        }
      },
      update: {},
      create: {
        ...metrics,
        leadSources: {
          whatsapp: 25,
          website: 12,
          social: 8
        }
      }
    })
  }

  // Create interaction metrics
  await prisma.interactionMetrics.upsert({
    where: {
      userId_date: {
        userId: testUser.id,
        date: today
      }
    },
    update: {},
    create: {
      userId: testUser.id,
      date: today,
      totalMessages: 156,
      avgResponseTime: 1.2,
      engagementScore: 87.5,
      satisfactionRate: 94.8,
      conversationVolume: 23
    }
  })

  // Create sales pipeline metrics
  await prisma.salesPipelineMetrics.upsert({
    where: {
      userId_date: {
        userId: testUser.id,
        date: today
      }
    },
    update: {},
    create: {
      userId: testUser.id,
      date: today,
      prospectStage: 45,
      qualifiedStage: 32,
      proposalStage: 18,
      negotiationStage: 12,
      closedWonStage: 8,
      closedLostStage: 4,
      totalDealValue: 2450000,
      avgDealSize: 156250,
      winRate: 66.7
    }
  })

  // Create AI agent metrics
  await prisma.aIAgentMetrics.upsert({
    where: {
      userId_date: {
        userId: testUser.id,
        date: today
      }
    },
    update: {},
    create: {
      userId: testUser.id,
      date: today,
      automationSuccessRate: 94.2,
      tasksCompleted: 1248,
      timeSaved: 156.5,
      errorRate: 2.1,
      userSatisfaction: 4.8,
      costSavings: 450000
    }
  })

  console.log('✅ Created sample metrics data')

  // Create sample chat messages
  const existingMessages = await prisma.chatMessage.count()
  if (existingMessages === 0) {
    const chatMessages = [
      {
        userId: testUser.id,
        sessionId: `${testUser.id}-ai_bot-sample`,
        role: 'user' as const,
        content: 'How can I improve my response times?',
        chatType: 'ai_bot' as const
      },
      {
        userId: testUser.id,
        sessionId: `${testUser.id}-ai_bot-sample`,
        role: 'assistant' as const,
        content: 'Great question! Based on your metrics, I can suggest several strategies to improve response times:\n\n1. Set up instant auto-responses for common inquiries\n2. Create smart message templates\n3. Use priority routing for high-value leads\n\nWould you like me to walk you through setting these up?',
        chatType: 'ai_bot' as const
      }
    ]

    for (const message of chatMessages) {
      await prisma.chatMessage.create({
        data: message
      })
    }
    console.log('✅ Created sample chat messages')
  } else {
    console.log('ℹ️  Chat messages already exist, skipping...')
  }

  console.log('🎉 Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
