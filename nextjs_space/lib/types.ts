
import { NextApiRequest } from 'next'
import { User } from '@prisma/client'

export interface ExtendedNextApiRequest extends NextApiRequest {
  user?: User
}

export interface ConsultationFormData {
  name: string
  email: string
  phone?: string
  businessType: string
  companyName?: string
  teamSize: string
  monthlyRevenue: string
  currentChallenges: string
  automationGoals: string
  preferredTime?: string
  message?: string
}

export interface ContactFormData {
  name: string
  email: string
  subject?: string
  message: string
  phone?: string
  company?: string
  formType: 'CONTACT' | 'DEMO' | 'SUPPORT'
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  messageType: 'text' | 'image' | 'file'
  chatType: 'support' | 'ai_bot' | 'agent'
  createdAt: Date
}

export interface DashboardMetrics {
  leadMetrics: {
    newLeads: number
    qualifiedLeads: number
    convertedLeads: number
    conversionRate: number
    leadSources: Record<string, number>
  }
  interactionMetrics: {
    totalMessages: number
    avgResponseTime: number
    engagementScore: number
    satisfactionRate: number
    conversationVolume: number
  }
  salesMetrics: {
    prospectStage: number
    qualifiedStage: number
    proposalStage: number
    negotiationStage: number
    closedWonStage: number
    closedLostStage: number
    totalDealValue: number
    avgDealSize: number
    winRate: number
  }
  aiMetrics: {
    automationSuccessRate: number
    tasksCompleted: number
    timeSaved: number
    errorRate: number
    userSatisfaction: number
    costSavings: number
  }
}
