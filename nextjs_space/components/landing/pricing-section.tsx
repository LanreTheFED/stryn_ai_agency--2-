
'use client'

import { motion } from 'framer-motion'
import { Check, Star, ArrowRight, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'

const pricingPlans = [
  {
    name: "Starter",
    price: "₦25,000",
    period: "/month",
    description: "Perfect for small businesses getting started with AI automation",
    popular: false,
    features: [
      "WhatsApp AI automation",
      "Basic lead generation",
      "Simple follow-up sequences",
      "Dashboard with key metrics",
      "Email support",
      "Up to 500 conversations/month",
      "2 AI workflows",
      "Basic integrations"
    ],
    cta: "Start Free Trial",
    guarantee: "7-day free trial"
  },
  {
    name: "Growth",
    price: "₦85,000",
    period: "/month",
    description: "For growing businesses ready to scale with advanced AI features",
    popular: true,
    features: [
      "Everything in Starter",
      "Multi-channel automation (WhatsApp, Web, Social)",
      "Advanced conversation AI",
      "Complete sales pipeline automation",
      "BI dashboard with advanced analytics",
      "Priority support",
      "Up to 2,500 conversations/month",
      "10 AI workflows",
      "Custom integrations",
      "A/B testing for messages",
      "Lead scoring & qualification"
    ],
    cta: "Start Growing",
    guarantee: "30-day money-back guarantee"
  },
  {
    name: "Enterprise",
    price: "₦250,000",
    period: "/month",
    description: "For established businesses requiring full-scale AI automation",
    popular: false,
    features: [
      "Everything in Growth",
      "Unlimited conversations",
      "Custom AI model training",
      "Advanced BI & reporting",
      "Dedicated account manager",
      "24/7 phone support",
      "White-label options",
      "Unlimited AI workflows",
      "API access",
      "Custom development",
      "Staff training included",
      "SLA guarantee"
    ],
    cta: "Book Enterprise Demo",
    guarantee: "Custom SLA & guarantees"
  }
]

export function PricingSection() {
  return (
    <section className="py-24 bg-black relative">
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
            Transparent <span className="text-gradient">Pricing</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Choose the perfect plan for your business. No hidden fees, no setup costs, no long-term contracts required.
          </p>
          
          <div className="inline-flex items-center px-6 py-3 bg-green-900/20 border border-green-600/30 rounded-full text-green-400">
            <Zap className="w-5 h-5 mr-2" />
            All plans include free setup and onboarding
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <Card className={`relative h-full ${
                plan.popular 
                  ? 'bg-gradient-to-br from-red-900/30 to-yellow-900/30 border-red-600/50 luxury-shadow scale-105' 
                  : 'bg-black/50 border-white/10'
              } hover:border-red-600/30 transition-all duration-300 group`}>
                
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-red-600 text-white px-6 py-2 rounded-full text-sm font-bold flex items-center">
                      <Star className="w-4 h-4 mr-1" />
                      Most Popular
                    </div>
                  </div>
                )}

                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-2xl font-bold text-white mb-2">
                    {plan.name}
                  </CardTitle>
                  <p className="text-gray-400 mb-4">
                    {plan.description}
                  </p>
                  
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl lg:text-5xl font-bold text-white">
                      {plan.price}
                    </span>
                    <span className="text-gray-400 ml-2">
                      {plan.period}
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-500 mt-2">
                    {plan.guarantee}
                  </p>
                </CardHeader>

                <CardContent className="px-6 pb-6">
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <Check className="w-5 h-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-300 text-sm">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link href="#consultation">
                    <Button 
                      className={`w-full py-6 text-lg font-semibold transition-all duration-300 group-hover:scale-105 ${
                        plan.popular
                          ? 'bg-red-600 hover:bg-red-700 text-white luxury-shadow'
                          : 'bg-yellow-600 hover:bg-yellow-700 text-black'
                      }`}
                    >
                      {plan.cta}
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Custom Solutions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Card className="bg-gradient-to-r from-gray-900/50 to-black/50 border-white/10 text-center">
            <CardContent className="p-12">
              <h3 className="text-3xl font-bold text-white mb-4">
                Need Something Custom?
              </h3>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Every business is unique. If our standard plans don't fit your needs, we'll create a custom solution that does.
              </p>
              
              <div className="grid md:grid-cols-3 gap-8 mb-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Zap className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-lg font-semibold text-yellow-400 mb-2">Custom Workflows</h4>
                  <p className="text-gray-400 text-sm">Tailored automation for your specific business processes</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Star className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-lg font-semibold text-yellow-400 mb-2">Dedicated Team</h4>
                  <p className="text-gray-400 text-sm">Personal account manager and development team</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-lg font-semibold text-yellow-400 mb-2">Success Guarantee</h4>
                  <p className="text-gray-400 text-sm">We guarantee results or work with you until you're satisfied</p>
                </div>
              </div>
              
              <Link href="#consultation">
                <Button className="bg-gradient-to-r from-red-600 to-yellow-600 hover:from-red-700 hover:to-yellow-700 text-white px-12 py-6 text-lg font-semibold transition-all duration-300 hover:scale-105 luxury-shadow">
                  Schedule Custom Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>

        {/* Money Back Guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center px-8 py-4 bg-green-900/20 border border-green-600/30 rounded-full">
            <Check className="w-6 h-6 text-green-400 mr-3" />
            <div className="text-left">
              <p className="text-green-400 font-semibold">30-Day Money-Back Guarantee</p>
              <p className="text-gray-400 text-sm">Not satisfied? Get a full refund, no questions asked.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
