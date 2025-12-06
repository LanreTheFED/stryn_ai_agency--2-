
'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  TrendingUp, 
  Users, 
  MessageSquare, 
  Clock,
  Target,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Download
} from 'lucide-react'
import { AnimatedCounter } from '@/components/ui/animated-counter'
import dynamic from 'next/dynamic'

// Dynamically import chart components with proper TypeScript handling
const AnalyticsCharts = dynamic(() => import('@/components/dashboard/analytics-charts'), {
  ssr: false,
  loading: () => <div className="h-80 flex items-center justify-center text-gray-400">Loading charts...</div>
})

// Sample data
const leadTrendsData = [
  { name: 'Jan', leads: 120, qualified: 85, converted: 24 },
  { name: 'Feb', leads: 185, qualified: 125, converted: 38 },
  { name: 'Mar', leads: 160, qualified: 110, converted: 42 },
  { name: 'Apr', leads: 220, qualified: 165, converted: 55 },
  { name: 'May', leads: 280, qualified: 210, converted: 68 },
  { name: 'Jun', leads: 320, qualified: 245, converted: 78 },
]

const conversionData = [
  { name: 'Week 1', rate: 18.5 },
  { name: 'Week 2', rate: 22.1 },
  { name: 'Week 3', rate: 19.8 },
  { name: 'Week 4', rate: 24.3 },
]

const channelData = [
  { name: 'WhatsApp', value: 45, color: '#60B5FF' },
  { name: 'Website', value: 25, color: '#FF9149' },
  { name: 'Social Media', value: 20, color: '#FF9898' },
  { name: 'Referrals', value: 10, color: '#80D8C3' },
]

const performanceMetrics = [
  {
    title: 'Response Time',
    value: '1.2',
    suffix: 'min',
    change: '-15%',
    trending: 'down',
    icon: Clock,
    color: 'text-green-400'
  },
  {
    title: 'Lead Conversion',
    value: '24.5',
    suffix: '%',
    change: '+3.2%',
    trending: 'up',
    icon: Target,
    color: 'text-blue-400'
  },
  {
    title: 'Revenue Generated',
    value: '₦2.4',
    suffix: 'M',
    change: '+18%',
    trending: 'up',
    icon: DollarSign,
    color: 'text-yellow-400'
  },
  {
    title: 'Customer Satisfaction',
    value: '4.8',
    suffix: '/5',
    change: '+0.2',
    trending: 'up',
    icon: Users,
    color: 'text-red-400'
  }
]

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Analytics Dashboard</h1>
          <p className="text-gray-400">Track your AI automation performance and insights</p>
        </div>
        <Button className="bg-red-600 hover:bg-red-700 text-white">
          <Download className="w-4 h-4 mr-2" />
          Export Report
        </Button>
      </motion.div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {performanceMetrics.map((metric, index) => (
          <motion.div
            key={metric.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="bg-black/50 border-white/10 hover:border-red-600/30 transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <metric.icon className={`w-8 h-8 ${metric.color}`} />
                  <div className={`flex items-center text-sm font-medium ${
                    metric.trending === 'up' ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {metric.change}
                    {metric.trending === 'up' ? 
                      <ArrowUpRight className="w-4 h-4 ml-1" /> : 
                      <ArrowDownRight className="w-4 h-4 ml-1" />
                    }
                  </div>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white mb-1">
                    <AnimatedCounter end={parseFloat(metric.value.replace(/[^\d.]/g, ''))} suffix={metric.suffix} prefix={metric.value.includes('₦') ? '₦' : ''} />
                  </p>
                  <p className="text-gray-400 text-sm">{metric.title}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <AnalyticsCharts 
          leadTrendsData={leadTrendsData}
          conversionData={conversionData}
          channelData={channelData}
        />
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6">

        {/* AI Performance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <Card className="bg-black/50 border-white/10">
            <CardHeader>
              <CardTitle className="text-xl text-white">AI Agent Performance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Success Rate</span>
                  <span className="text-green-400 font-semibold">94.2%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-green-400 h-2 rounded-full" style={{width: '94.2%'}}></div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Tasks Completed</span>
                  <span className="text-blue-400 font-semibold">1,248</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-blue-400 h-2 rounded-full" style={{width: '87%'}}></div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Time Saved</span>
                  <span className="text-yellow-400 font-semibold">156 hrs</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-yellow-400 h-2 rounded-full" style={{width: '78%'}}></div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Cost Savings</span>
                  <span className="text-red-400 font-semibold">₦450k</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-red-400 h-2 rounded-full" style={{width: '92%'}}></div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
