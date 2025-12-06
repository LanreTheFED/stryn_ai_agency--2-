
'use client'

import { 
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { TrendingUp, Target, MessageSquare } from 'lucide-react'

interface AnalyticsChartsProps {
  leadTrendsData: Array<{
    name: string
    leads: number
    qualified: number
    converted: number
  }>
  conversionData: Array<{
    name: string
    rate: number
  }>
  channelData: Array<{
    name: string
    value: number
    color: string
  }>
}

export default function AnalyticsCharts({ 
  leadTrendsData, 
  conversionData, 
  channelData 
}: AnalyticsChartsProps) {
  return (
    <div className="space-y-6">
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Lead Generation Trends */}
        <Card className="bg-black/50 border-white/10">
          <CardHeader>
            <CardTitle className="text-xl text-white flex items-center">
              <TrendingUp className="w-5 h-5 mr-2" />
              Lead Generation Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={leadTrendsData}>
                  <XAxis 
                    dataKey="name" 
                    tickLine={false}
                    tick={{ fontSize: 10, fill: '#9CA3AF' }}
                  />
                  <YAxis 
                    tickLine={false}
                    tick={{ fontSize: 10, fill: '#9CA3AF' }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1F1F1F', 
                      border: '1px solid #374151',
                      borderRadius: '8px',
                      fontSize: '11px'
                    }}
                  />
                  <Legend 
                    wrapperStyle={{ fontSize: '11px' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="leads" 
                    stroke="#60B5FF" 
                    strokeWidth={2}
                    name="Total Leads"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="qualified" 
                    stroke="#FF9149" 
                    strokeWidth={2}
                    name="Qualified Leads"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="converted" 
                    stroke="#FF9898" 
                    strokeWidth={2}
                    name="Converted Leads"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Conversion Rate */}
        <Card className="bg-black/50 border-white/10">
          <CardHeader>
            <CardTitle className="text-xl text-white flex items-center">
              <Target className="w-5 h-5 mr-2" />
              Conversion Rate Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={conversionData}>
                  <XAxis 
                    dataKey="name"
                    tickLine={false}
                    tick={{ fontSize: 10, fill: '#9CA3AF' }}
                  />
                  <YAxis 
                    tickLine={false}
                    tick={{ fontSize: 10, fill: '#9CA3AF' }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1F1F1F', 
                      border: '1px solid #374151',
                      borderRadius: '8px',
                      fontSize: '11px'
                    }}
                  />
                  <Bar 
                    dataKey="rate" 
                    fill="#FF6363" 
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Lead Sources */}
      <Card className="bg-black/50 border-white/10">
        <CardHeader>
          <CardTitle className="text-xl text-white flex items-center">
            <MessageSquare className="w-5 h-5 mr-2" />
            Lead Sources Distribution
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={channelData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                >
                  {channelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1F1F1F', 
                    border: '1px solid #374151',
                    borderRadius: '8px',
                    fontSize: '11px'
                  }}
                />
                <Legend 
                  verticalAlign="top"
                  wrapperStyle={{ fontSize: '11px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
