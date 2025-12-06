
'use client'

import { motion } from 'framer-motion'
import { BarChart3, MessageCircle, Shield, Smartphone, Zap, Globe } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import Image from 'next/image'

const features = [
  {
    icon: BarChart3,
    title: "BI Dashboard & Analytics",
    description: "Get real-time insights into your business performance with beautiful charts and actionable data that actually helps you make money.",
    benefits: ["Revenue tracking", "Lead analytics", "Performance metrics", "Custom reports"],
    image: "/assets/design-ref-1.jpg"
  },
  {
    icon: MessageCircle,
    title: "Multi-Channel Chat System",
    description: "One interface to manage WhatsApp, website chat, social media messages, and support tickets. Never miss a customer again.",
    benefits: ["WhatsApp integration", "Live chat support", "AI chatbot", "Message history"],
    image: "/assets/design-ref-2.jpg"
  },
  {
    icon: Smartphone,
    title: "Mobile-First Design",
    description: "Built for Nigerian infrastructure. Fast loading even on slow networks, works perfectly on mobile, optimized for local conditions.",
    benefits: ["Lightning fast loading", "Offline capabilities", "Low bandwidth mode", "Mobile optimized"],
    image: "/assets/design-ref-1.jpg"
  }
]

export function FeaturesSection() {
  return (
    <section className="py-24 bg-black relative">
      <div className="absolute inset-0 bg-grid opacity-5" />
      
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            Luxury Features for <span className="text-gradient">Modern Businesses</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Everything you need to run a modern, automated business. Built specifically for the Nigerian market with luxury-grade reliability.
          </p>
        </motion.div>

        <div className="space-y-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <Card className="bg-gradient-to-br from-gray-900/50 to-black/50 border-white/10 luxury-shadow overflow-hidden">
                <CardContent className="p-0">
                  <div className={`grid lg:grid-cols-2 gap-0 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                    {/* Content */}
                    <div className="p-8 lg:p-12 space-y-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-yellow-600 rounded-xl flex items-center justify-center">
                          <feature.icon className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-3xl font-bold text-white">
                          {feature.title}
                        </h3>
                      </div>
                      
                      <p className="text-xl text-gray-300 leading-relaxed">
                        {feature.description}
                      </p>
                      
                      <div className="grid grid-cols-2 gap-4">
                        {feature.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-yellow-400 rounded-full" />
                            <span className="text-gray-400">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Image */}
                    <div className={`relative h-80 lg:h-96 ${index % 2 === 1 ? 'lg:order-first' : ''}`}>
                      <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-yellow-600/20" />
                      <Image
                        src={feature.image}
                        alt={feature.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Additional Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16"
        >
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "Enterprise Security",
                description: "Bank-grade encryption and security protocols to protect your business data."
              },
              {
                icon: Zap,
                title: "Lightning Fast",
                description: "Optimized for Nigerian internet speeds. Fast loading even during peak hours."
              },
              {
                icon: Globe,
                title: "24/7 Support",
                description: "Round-the-clock technical support from our team of Nigerian AI experts."
              }
            ].map((item, index) => (
              <Card key={index} className="bg-black/30 border-white/10 text-center group hover:border-red-600/30 transition-all duration-300">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-yellow-600 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-3">{item.title}</h4>
                  <p className="text-gray-400">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
