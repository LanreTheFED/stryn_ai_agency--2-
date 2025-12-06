
'use client'

import { motion } from 'framer-motion'
import { Users, MessageSquare, TrendingUp, Heart, ArrowRight } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const services = [
  {
    icon: Users,
    title: "Lead Generation & Capture",
    description: "Your AI never sleeps. Capture every WhatsApp message, website visitor, and social media inquiry instantly - even during NEPA outages.",
    features: ["24/7 WhatsApp automation", "Website chat integration", "Social media lead capture", "Smart lead scoring"],
    color: "from-red-600 to-red-800"
  },
  {
    icon: MessageSquare,
    title: "Follow-up & Nurturing",
    description: "Stop losing customers to poor follow-up. Your AI remembers every conversation, sends personalized messages, and builds relationships automatically.",
    features: ["Personalized message sequences", "Intelligent conversation memory", "Multi-channel nurturing", "Behavioral triggers"],
    color: "from-yellow-600 to-yellow-800"
  },
  {
    icon: TrendingUp,
    title: "Conversion & Sales Assistant",
    description: "Turn more conversations into sales with AI that understands Nigerian business culture, handles objections, and closes deals naturally.",
    features: ["Natural conversation flow", "Objection handling", "Price negotiation", "Cultural awareness"],
    color: "from-red-800 to-yellow-600"
  },
  {
    icon: Heart,
    title: "Customer Retention & Loyalty",
    description: "Keep customers coming back with personalized check-ins, special offers, and proactive support that makes them feel valued.",
    features: ["Loyalty program automation", "Personalized offers", "Proactive support", "Feedback collection"],
    color: "from-yellow-800 to-red-600"
  }
]

export function ServicesSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-black to-gray-900 relative">
      <div className="absolute inset-0 bg-grid opacity-10" />
      
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            Complete <span className="text-gradient">AI Sales System</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            From first contact to loyal customer - our AI handles every stage of your sales process with the sophistication of a luxury concierge service.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <Card className="h-full bg-black/50 border-white/10 hover:border-red-600/30 transition-all duration-300 group luxury-shadow">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-red-400 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-gray-300 mb-6 leading-relaxed">
                        {service.description}
                      </p>
                      
                      <ul className="space-y-2 mb-6">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center text-gray-400">
                            <div className="w-2 h-2 bg-yellow-400 rounded-full mr-3" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      
                      <Button 
                        variant="outline" 
                        className="border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black transition-all duration-300 group"
                      >
                        Learn More
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
