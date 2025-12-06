
'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Bot, Zap, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatedCounter } from '@/components/ui/animated-counter'

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 via-black to-yellow-900/20" />
      
      {/* Floating Elements */}
      <motion.div
        className="absolute top-20 left-10 w-20 h-20 bg-red-600/20 rounded-full blur-xl"
        animate={{ y: [0, -20, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-32 right-16 w-32 h-32 bg-yellow-400/20 rounded-full blur-xl"
        animate={{ y: [0, 20, 0], scale: [1, 0.9, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              className="inline-flex items-center px-4 py-2 bg-red-600/20 border border-red-600/30 rounded-full text-red-400"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Zap className="w-4 h-4 mr-2" />
              Nigeria's Premier AI Automation Agency
            </motion.div>

            <motion.h1 
              className="text-5xl lg:text-7xl font-bold leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Transform Your Business with{' '}
              <span className="text-gradient">AI Automation</span>
            </motion.h1>

            <motion.p 
              className="text-xl lg:text-2xl text-gray-300 leading-relaxed max-w-2xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Stop losing revenue to manual processes. Stryn's luxury AI solutions automate your lead generation, customer service, and sales - so you can be{' '}
              <span className="text-yellow-400 font-semibold">proactive, not reactive</span>.
            </motion.p>

            {/* Stats */}
            <motion.div 
              className="grid grid-cols-3 gap-8 py-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-red-400">
                  <AnimatedCounter end={300} suffix="%" />
                </div>
                <p className="text-gray-400 text-sm">Revenue Increase</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400">
                  <AnimatedCounter end={24} suffix="/7" />
                </div>
                <p className="text-gray-400 text-sm">AI Availability</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400">
                  <AnimatedCounter end={80} suffix="%" />
                </div>
                <p className="text-gray-400 text-sm">Time Saved</p>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Link href="#consultation">
                <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg group transition-all duration-300 hover:scale-105 luxury-shadow">
                  Book Free Consultation
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/auth/signin">
                <Button variant="outline" className="border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black px-8 py-6 text-lg transition-all duration-300">
                  View Dashboard
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Visual */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative w-full h-96 lg:h-[600px]">
              {/* Logo */}
              <motion.div 
                className="absolute inset-0 flex items-center justify-center"
                animate={{ scale: [1, 1.05, 1], rotate: [0, 1, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="relative w-72 h-72 lg:w-96 lg:h-96">
                  <Image
                    src="/assets/stryn-logo.png"
                    alt="Stryn AI Automation"
                    fill
                    className="object-contain filter drop-shadow-2xl"
                    priority
                  />
                </div>
              </motion.div>

              {/* Floating Icons */}
              {[
                { Icon: Bot, position: 'top-8 left-8', delay: 0.8 },
                { Icon: TrendingUp, position: 'top-16 right-12', delay: 1.0 },
                { Icon: Zap, position: 'bottom-20 left-12', delay: 1.2 },
              ].map(({ Icon, position, delay }, index) => (
                <motion.div
                  key={index}
                  className={`absolute ${position} w-16 h-16 bg-gradient-to-br from-red-600/30 to-yellow-600/30 rounded-full flex items-center justify-center glass-effect`}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay, type: "spring", stiffness: 200 }}
                >
                  <Icon className="w-8 h-8 text-white" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
