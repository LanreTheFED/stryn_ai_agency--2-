
'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Mail, Phone, MapPin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/10">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="py-12 grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-3">
              <div className="relative w-8 h-8">
                <Image
                  src="/assets/stryn-logo.png"
                  alt="Stryn"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="text-xl font-bold text-white">Stryn</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Nigeria's premier AI automation agency. Transforming businesses with luxury AI solutions that make you proactive, not reactive.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center text-gray-400">
                <Mail className="w-4 h-4 mr-2" />
                hello@stryn.ai
              </div>
              <div className="flex items-center text-gray-400">
                <Phone className="w-4 h-4 mr-2" />
                +234 (0) 123 456 7890
              </div>
              <div className="flex items-center text-gray-400">
                <MapPin className="w-4 h-4 mr-2" />
                Lagos, Nigeria
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <div className="space-y-2">
              {[
                'Lead Generation',
                'Follow-up Automation',
                'Conversion Optimization',
                'Customer Retention'
              ].map((service) => (
                <Link
                  key={service}
                  href="/#services"
                  className="block text-gray-400 hover:text-white text-sm transition-colors"
                >
                  {service}
                </Link>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <div className="space-y-2">
              {[
                { name: 'About Us', href: '/#about' },
                { name: 'Contact', href: '/#contact' },
                { name: 'Book Consultation', href: '/#consultation' },
              ].map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block text-gray-400 hover:text-white text-sm transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Get Started */}
          <div>
            <h4 className="text-white font-semibold mb-4">Get Started</h4>
            <div className="space-y-2">
              {[
                { name: 'Sign In', href: '/auth/signin' },
                { name: 'View Pricing', href: '/#pricing' },
                { name: 'Book Demo', href: '/#consultation' },
              ].map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block text-gray-400 hover:text-white text-sm transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 py-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>© {new Date().getFullYear()} Stryn AI Automation Agency. All rights reserved.</p>
          <p className="mt-2 md:mt-0">
            Made with ❤️ in Nigeria for Nigerian businesses
          </p>
        </div>
      </div>
    </footer>
  )
}
