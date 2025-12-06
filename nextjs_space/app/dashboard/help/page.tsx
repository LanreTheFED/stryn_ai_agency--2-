
'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { 
  Search,
  BookOpen,
  Video,
  MessageCircle,
  ExternalLink,
  ChevronRight,
  Star,
  Clock,
  Users,
  Zap,
  Target,
  BarChart3,
  HelpCircle,
  PhoneCall,
  Mail,
  Calendar
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'

const quickLinks = [
  {
    title: 'Getting Started Guide',
    description: 'Learn the basics of AI automation',
    icon: BookOpen,
    time: '5 min read',
    category: 'Basics'
  },
  {
    title: 'Setting Up WhatsApp Integration',
    description: 'Connect your WhatsApp Business account',
    icon: MessageCircle,
    time: '10 min read',
    category: 'Integration'
  },
  {
    title: 'Dashboard Analytics Overview',
    description: 'Understanding your performance metrics',
    icon: BarChart3,
    time: '7 min read',
    category: 'Analytics'
  },
  {
    title: 'AI Agent Configuration',
    description: 'Customize your AI assistant behavior',
    icon: Zap,
    time: '12 min read',
    category: 'Advanced'
  }
]

const videoTutorials = [
  {
    title: 'Stryn Platform Overview',
    duration: '8:42',
    views: '1.2k views',
    thumbnail: '/assets/design-ref-1.jpg'
  },
  {
    title: 'Lead Generation Setup',
    duration: '12:15',
    views: '850 views',
    thumbnail: '/assets/design-ref-2.jpg'
  },
  {
    title: 'Advanced Automation Workflows',
    duration: '15:30',
    views: '650 views',
    thumbnail: '/assets/design-ref-1.jpg'
  }
]

const faqs = [
  {
    question: 'How quickly can I set up my AI automation?',
    answer: 'Most businesses can have their basic AI automation running within 24 hours. Our setup process includes onboarding, WhatsApp integration, and initial conversation flows.',
    category: 'Setup'
  },
  {
    question: 'What happens if my AI agent doesn\'t understand a customer?',
    answer: 'Our AI has multiple fallback options: it can ask clarifying questions, transfer to a human agent, or collect contact information for follow-up. The system learns from each interaction to improve over time.',
    category: 'AI Behavior'
  },
  {
    question: 'Can I customize the AI responses for my business?',
    answer: 'Absolutely! You can customize conversation flows, set business-specific responses, define your brand voice, and create custom templates for different scenarios.',
    category: 'Customization'
  },
  {
    question: 'How do I track my ROI from AI automation?',
    answer: 'Our analytics dashboard shows lead generation metrics, conversion rates, time saved, and revenue generated. You can export detailed reports to measure your return on investment.',
    category: 'Analytics'
  },
  {
    question: 'Is my customer data secure?',
    answer: 'Yes, we use bank-grade encryption and comply with international data protection standards. Your customer data is stored securely and never shared with third parties.',
    category: 'Security'
  },
  {
    question: 'Can I integrate with other tools I already use?',
    answer: 'We offer integrations with popular CRM systems, email marketing tools, and business apps. Custom integrations are available for Enterprise plans.',
    category: 'Integrations'
  }
]

const supportOptions = [
  {
    title: 'Live Chat Support',
    description: 'Get instant help from our support team',
    icon: MessageCircle,
    action: 'Start Chat',
    available: 'Available 24/7'
  },
  {
    title: 'Phone Support',
    description: 'Speak directly with our experts',
    icon: PhoneCall,
    action: 'Call Now',
    available: 'Mon-Fri 9AM-6PM'
  },
  {
    title: 'Email Support',
    description: 'Send us detailed questions',
    icon: Mail,
    action: 'Send Email',
    available: 'Response within 24hrs'
  },
  {
    title: 'Book 1-on-1 Session',
    description: 'Personal guidance from AI experts',
    icon: Video,
    action: 'Schedule Call',
    available: 'Premium feature'
  }
]

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', 'Setup', 'AI Behavior', 'Customization', 'Analytics', 'Security', 'Integrations']
  
  const filteredFAQs = faqs.filter(faq => 
    (selectedCategory === 'All' || faq.category === selectedCategory) &&
    (searchQuery === '' || faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || faq.answer.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h1 className="text-3xl font-bold text-white mb-2">Help Center</h1>
        <p className="text-gray-400 mb-6">Find answers, tutorials, and get the support you need</p>
        
        {/* Search */}
        <div className="max-w-md mx-auto relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for help articles..."
            className="pl-10 bg-gray-900 border-gray-700"
          />
        </div>
      </motion.div>

      {/* Quick Links */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <h2 className="text-2xl font-bold text-white mb-4">Quick Start</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {quickLinks.map((link, index) => (
            <Card key={index} className="bg-black/50 border-white/10 hover:border-red-600/30 transition-all duration-300 cursor-pointer group">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-red-600/20 rounded-lg flex items-center justify-center">
                      <link.icon className="w-5 h-5 text-red-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-semibold mb-1 group-hover:text-red-400 transition-colors">
                        {link.title}
                      </h3>
                      <p className="text-gray-400 text-sm mb-2">{link.description}</p>
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <div className="flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {link.time}
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {link.category}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-red-400 transition-colors" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* Video Tutorials */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-white">Video Tutorials</h2>
          <Button variant="outline" className="border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black">
            <ExternalLink className="w-4 h-4 mr-2" />
            View All Videos
          </Button>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {videoTutorials.map((video, index) => (
            <Card key={index} className="bg-black/50 border-white/10 hover:border-red-600/30 transition-all duration-300 cursor-pointer group overflow-hidden">
              <div className="relative h-48 bg-gray-800">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 rounded text-white text-xs">
                  {video.duration}
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Video className="w-6 h-6 text-white ml-0.5" />
                  </div>
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="text-white font-semibold mb-2 group-hover:text-red-400 transition-colors">
                  {video.title}
                </h3>
                <p className="text-gray-400 text-sm">{video.views}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* FAQ Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <h2 className="text-2xl font-bold text-white mb-4">Frequently Asked Questions</h2>
        
        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className={selectedCategory === category 
                ? "bg-red-600 hover:bg-red-700 text-white"
                : "border-gray-600 text-gray-400 hover:text-white hover:border-white"
              }
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="space-y-4">
          {filteredFAQs.map((faq, index) => (
            <Card key={index} className="bg-black/50 border-white/10">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-yellow-400/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <HelpCircle className="w-4 h-4 text-yellow-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-semibold mb-2">{faq.question}</h3>
                    <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                    <Badge variant="outline" className="mt-3 text-xs">
                      {faq.category}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredFAQs.length === 0 && (
          <div className="text-center py-12">
            <HelpCircle className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-400 mb-2">No results found</h3>
            <p className="text-gray-500">Try adjusting your search or category filter</p>
          </div>
        )}
      </motion.div>

      {/* Support Options */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <h2 className="text-2xl font-bold text-white mb-4">Need More Help?</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {supportOptions.map((option, index) => (
            <Card key={index} className="bg-black/50 border-white/10 hover:border-red-600/30 transition-all duration-300 text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <option.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-white font-semibold mb-2">{option.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{option.description}</p>
                <p className="text-gray-500 text-xs mb-4">{option.available}</p>
                <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                  {option.action}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* Contact Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <Card className="bg-gradient-to-r from-red-900/20 to-yellow-900/20 border-red-600/30">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Still Need Help?</h3>
            <p className="text-gray-300 mb-6">
              Our team of AI automation experts is here to help you succeed. Get personalized support and guidance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/dashboard/chat">
                <Button className="bg-red-600 hover:bg-red-700 text-white">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Start Live Chat
                </Button>
              </Link>
              <Link href="/#consultation">
                <Button variant="outline" className="border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black">
                  <Calendar className="w-4 h-4 mr-2" />
                  Book Consultation
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
