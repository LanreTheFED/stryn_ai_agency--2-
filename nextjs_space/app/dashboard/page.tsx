
'use client'

import { useSession } from 'next-auth/react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  Users, 
  MessageCircle, 
  TrendingUp, 
  Bot,
  ArrowUpRight,
  Calendar,
  Clock,
  Target,
  BarChart3
} from 'lucide-react'
import { AnimatedCounter } from '@/components/ui/animated-counter'
import { cn } from '@/lib/utils'
import Link from 'next/link'

const statsCards = [
  {
    title: 'Total Leads',
    value: 1248,
    change: '+12%',
    icon: Users,
    color: 'text-blue-400',
    bgColor: 'bg-blue-600/20'
  },
  {
    title: 'Conversations',
    value: 3456,
    change: '+8%',
    icon: MessageCircle,
    color: 'text-green-400',
    bgColor: 'bg-green-600/20'
  },
  {
    title: 'Conversion Rate',
    value: 24.5,
    suffix: '%',
    change: '+3%',
    icon: TrendingUp,
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-600/20'
  },
  {
    title: 'AI Efficiency',
    value: 94.2,
    suffix: '%',
    change: '+1%',
    icon: Bot,
    color: 'text-red-400',
    bgColor: 'bg-red-600/20'
  }
]

const recentActivity = [
  {
    action: 'New lead captured',
    details: 'Phone inquiry from Lagos',
    time: '5 minutes ago',
    type: 'lead'
  },
  {
    action: 'Conversation completed',
    details: 'Real estate consultation finished',
    time: '12 minutes ago',
    type: 'conversation'
  },
  {
    action: 'Follow-up sent',
    details: 'Automated sequence triggered',
    time: '25 minutes ago',
    type: 'automation'
  },
  {
    action: 'Deal closed',
    details: '₦250,000 skincare order confirmed',
    time: '1 hour ago',
    type: 'sale'
  }
]

export default function DashboardOverview() {
  const { data: session } = useSession() || {}

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Welcome back, {session?.user?.name || 'User'}!
            </h1>
            <p className="text-gray-400">
              Here's what's happening with your AI automation today
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-400">Today's Date</p>
            <p className="text-lg font-semibold text-white">
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="bg-black/50 border-white/10 hover:border-red-600/30 transition-all duration-300 group">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={cn(`w-12 h-12 rounded-lg flex items-center justify-center`, stat.bgColor)}>
                    <stat.icon className={cn('w-6 h-6', stat.color)} />
                  </div>
                  <span className="text-green-400 text-sm font-medium flex items-center">
                    {stat.change}
                    <ArrowUpRight className="w-4 h-4 ml-1" />
                  </span>
                </div>
                
                <div className="space-y-1">
                  <p className="text-2xl font-bold text-white">
                    <AnimatedCounter 
                      end={stat.value} 
                      suffix={stat.suffix || ''} 
                    />
                  </p>
                  <p className="text-gray-400 text-sm">{stat.title}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card className="bg-black/50 border-white/10">
            <CardHeader>
              <CardTitle className="text-xl text-white flex items-center">
                <Target className="w-5 h-5 mr-2" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <Link href="/dashboard/analytics">
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    View Analytics
                  </Button>
                </Link>
                <Link href="/dashboard/chat">
                  <Button variant="outline" className="w-full border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Open Chat
                  </Button>
                </Link>
              </div>
              
              <div className="p-4 bg-gradient-to-r from-red-900/20 to-yellow-900/20 border border-red-600/30 rounded-lg">
                <h4 className="text-white font-semibold mb-2">🚀 Optimization Tip</h4>
                <p className="text-gray-300 text-sm mb-3">
                  Your response time could be improved by 23% with advanced message templates.
                </p>
                <Button size="sm" className="bg-yellow-600 hover:bg-yellow-700 text-black">
                  Optimize Now
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Card className="bg-black/50 border-white/10">
            <CardHeader>
              <CardTitle className="text-xl text-white flex items-center">
                <Clock className="w-5 h-5 mr-2" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-white/5 transition-colors">
                    <div className={cn(
                      'w-2 h-2 rounded-full mt-2 flex-shrink-0',
                      activity.type === 'lead' && 'bg-blue-400',
                      activity.type === 'conversation' && 'bg-green-400',
                      activity.type === 'automation' && 'bg-yellow-400',
                      activity.type === 'sale' && 'bg-red-400'
                    )} />
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium">
                        {activity.action}
                      </p>
                      <p className="text-gray-400 text-xs">
                        {activity.details}
                      </p>
                      <p className="text-gray-500 text-xs mt-1">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-4 pt-4 border-t border-white/10">
                <Button variant="ghost" className="w-full text-gray-400 hover:text-white">
                  View All Activity
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
