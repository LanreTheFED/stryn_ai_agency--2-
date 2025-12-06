
'use client'

import { motion } from 'framer-motion'
import { Star, Quote, TrendingUp, Users, Clock } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { AnimatedCounter } from '@/components/ui/animated-counter'

const testimonials = [
  {
    name: "Adebayo Okafor",
    title: "CEO, PhoneHub Lagos",
    business: "Phone Vendor",
    image: "/assets/stryn-logo.png",
    quote: "Before Stryn, I was losing 60% of my WhatsApp leads because I couldn't respond fast enough. Now my AI responds instantly, even when I'm sleeping. My sales increased by 280% in 3 months!",
    results: "280% sales increase",
    rating: 5
  },
  {
    name: "Chioma Nwosu",
    title: "Founder, GlowSkin Beauty",
    business: "Skincare Vendor",
    image: "/assets/stryn-logo.png",
    quote: "The AI knows all my product details and can handle customer questions better than some of my staff! It even negotiates prices within my guidelines. I've saved 40 hours per week.",
    results: "40 hours saved weekly",
    rating: 5
  },
  {
    name: "Ibrahim Hassan",
    title: "Managing Director, Hassan Properties",
    business: "Real Estate",
    image: "/assets/stryn-logo.png",
    quote: "Property inquiries come at all hours. Stryn's AI qualifies leads, books viewings, and even handles follow-ups. My conversion rate went from 12% to 45% because no lead is ignored.",
    results: "45% conversion rate",
    rating: 5
  },
  {
    name: "Funmi Adebola",
    title: "Business Consultant",
    business: "Consulting",
    image: "/assets/stryn-logo.png",
    quote: "Managing client communications was consuming my entire day. Now I focus on strategy while AI handles scheduling, follow-ups, and initial consultations. My productivity tripled.",
    results: "3x productivity increase",
    rating: 5
  },
  {
    name: "Emeka Okonkwo",
    title: "Owner, Taste of Home Restaurant",
    business: "Restaurant",
    image: "/assets/stryn-logo.png",
    quote: "Order taking, reservations, customer feedback - everything is automated. Even during peak hours, every customer gets instant attention. Our customer satisfaction is now 98%.",
    results: "98% satisfaction rate",
    rating: 5
  },
  {
    name: "Kemi Adesanya",
    title: "Fashion Designer, Kemi Couture",
    business: "Fashion",
    image: "/assets/stryn-logo.png",
    quote: "Custom orders require detailed conversations. The AI captures measurements, preferences, and delivery details perfectly. I can focus on creating while AI handles everything else.",
    results: "50% more orders processed",
    rating: 5
  }
]

const stats = [
  { icon: TrendingUp, value: 300, suffix: "%", label: "Average Revenue Increase" },
  { icon: Users, value: 500, suffix: "+", label: "Businesses Automated" },
  { icon: Clock, value: 50, suffix: " hrs", label: "Average Time Saved Weekly" },
  { icon: Star, value: 4.9, suffix: "/5", label: "Client Satisfaction" }
]

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-black to-gray-900 relative">
      <div className="absolute inset-0 bg-grid opacity-5" />
      
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            What Our Clients <span className="text-gradient">Are Saying</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Real results from real Nigerian businesses. See how Stryn is transforming companies across every industry.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
        >
          {stats.map((stat, index) => (
            <Card key={index} className="bg-black/30 border-white/10 text-center">
              <CardContent className="p-6">
                <stat.icon className="w-8 h-8 text-red-400 mx-auto mb-2" />
                <div className="text-3xl font-bold text-yellow-400 mb-1">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-gray-400 text-sm">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <Card className="bg-black/40 border-white/10 hover:border-red-600/30 transition-all duration-300 h-full group luxury-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  
                  <Quote className="w-8 h-8 text-red-400 mb-4 opacity-50" />
                  
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-semibold">{testimonial.name}</h4>
                      <p className="text-gray-400 text-sm">{testimonial.title}</p>
                      <p className="text-yellow-400 text-sm font-medium">{testimonial.business}</p>
                    </div>
                  </div>
                  
                  <div className="mt-4 p-3 bg-red-600/10 border border-red-600/20 rounded-lg">
                    <p className="text-red-400 text-sm font-semibold text-center">
                      {testimonial.results}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60">
            <div className="text-gray-400">
              <p className="text-sm">Trusted by</p>
              <p className="text-2xl font-bold text-white">500+</p>
              <p className="text-sm">Nigerian Businesses</p>
            </div>
            <div className="text-gray-400">
              <p className="text-sm">Average ROI</p>
              <p className="text-2xl font-bold text-green-400">300%</p>
              <p className="text-sm">In 90 Days</p>
            </div>
            <div className="text-gray-400">
              <p className="text-sm">Success Rate</p>
              <p className="text-2xl font-bold text-yellow-400">98%</p>
              <p className="text-sm">Implementation</p>
            </div>
            <div className="text-gray-400">
              <p className="text-sm">Support Rating</p>
              <p className="text-2xl font-bold text-red-400">4.9/5</p>
              <p className="text-sm">Client Satisfaction</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
