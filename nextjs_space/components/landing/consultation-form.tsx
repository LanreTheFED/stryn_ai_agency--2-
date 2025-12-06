
'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { toast } from '@/hooks/use-toast'
import { CalendarDays, CheckCircle, Clock, Phone } from 'lucide-react'

const consultationSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  businessType: z.string().min(1, 'Please select your business type'),
  companyName: z.string().optional(),
  teamSize: z.string().min(1, 'Please select your team size'),
  monthlyRevenue: z.string().min(1, 'Please select your monthly revenue range'),
  currentChallenges: z.string().min(10, 'Please describe your current challenges in detail'),
  automationGoals: z.string().min(10, 'Please describe your automation goals'),
  preferredTime: z.string().optional(),
  message: z.string().optional()
})

type ConsultationFormData = z.infer<typeof consultationSchema>

export function ConsultationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const form = useForm<ConsultationFormData>({
    resolver: zodResolver(consultationSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      businessType: '',
      companyName: '',
      teamSize: '',
      monthlyRevenue: '',
      currentChallenges: '',
      automationGoals: '',
      preferredTime: '',
      message: ''
    }
  })

  const onSubmit = async (data: ConsultationFormData) => {
    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/consultation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setIsSubmitted(true)
        toast({
          title: "Consultation Booked!",
          description: "We'll contact you within 24 hours to schedule your free consultation.",
        })
        form.reset()
      } else {
        throw new Error('Failed to submit consultation request')
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit consultation request. Please try again.",
        variant: "destructive"
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <section id="consultation" className="py-24 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <Card className="bg-green-900/20 border-green-600/30 luxury-shadow">
              <CardContent className="p-12">
                <CheckCircle className="w-20 h-20 text-green-400 mx-auto mb-6" />
                <h3 className="text-3xl font-bold text-white mb-4">
                  Consultation Booked Successfully!
                </h3>
                <p className="text-xl text-gray-300 mb-6">
                  Our AI automation experts will contact you within 24 hours to schedule your free consultation.
                </p>
                <div className="flex items-center justify-center space-x-6 text-gray-400">
                  <div className="flex items-center">
                    <Clock className="w-5 h-5 mr-2" />
                    <span>24hr Response</span>
                  </div>
                  <div className="flex items-center">
                    <Phone className="w-5 h-5 mr-2" />
                    <span>Free Consultation</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section id="consultation" className="py-24 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <CalendarDays className="w-16 h-16 text-red-400 mx-auto mb-6" />
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            Book Your <span className="text-gradient">Free Consultation</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Get a personalized AI automation strategy for your business. No commitments, no sales pressure - just expert insights tailored to your specific needs.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <h3 className="text-3xl font-bold text-white">What You'll Get:</h3>
            
            {[
              {
                title: "Custom AI Strategy",
                description: "Tailored automation roadmap specifically designed for your business model and industry."
              },
              {
                title: "ROI Projections",
                description: "Clear breakdown of potential savings and revenue increases with actual naira amounts."
              },
              {
                title: "Technical Roadmap",
                description: "Step-by-step implementation plan with timelines and milestones."
              },
              {
                title: "Risk Assessment",
                description: "Honest evaluation of challenges and how we'll overcome them together."
              }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
                className="flex items-start space-x-4"
              >
                <div className="w-3 h-3 bg-red-400 rounded-full mt-2 flex-shrink-0" />
                <div>
                  <h4 className="text-xl font-semibold text-yellow-400 mb-2">{benefit.title}</h4>
                  <p className="text-gray-300">{benefit.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Card className="bg-black/50 border-white/10 luxury-shadow">
              <CardHeader>
                <CardTitle className="text-2xl text-center text-white">
                  Book Your Free Consultation
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full Name *</FormLabel>
                            <FormControl>
                              <Input {...field} placeholder="John Doe" className="bg-gray-900 border-gray-700" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address *</FormLabel>
                            <FormControl>
                              <Input {...field} type="email" placeholder="john@example.com" className="bg-gray-900 border-gray-700" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl>
                              <Input {...field} placeholder="+234 123 456 7890" className="bg-gray-900 border-gray-700" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="companyName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Company Name</FormLabel>
                            <FormControl>
                              <Input {...field} placeholder="Your Company" className="bg-gray-900 border-gray-700" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="businessType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Business Type *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-gray-900 border-gray-700">
                                <SelectValue placeholder="Select your business type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Phone Vendor">Phone Vendor</SelectItem>
                              <SelectItem value="Real Estate">Real Estate</SelectItem>
                              <SelectItem value="Skincare/Beauty">Skincare/Beauty</SelectItem>
                              <SelectItem value="Consulting">Consulting</SelectItem>
                              <SelectItem value="E-commerce">E-commerce</SelectItem>
                              <SelectItem value="Restaurant/Food">Restaurant/Food</SelectItem>
                              <SelectItem value="Fashion/Clothing">Fashion/Clothing</SelectItem>
                              <SelectItem value="Education/Training">Education/Training</SelectItem>
                              <SelectItem value="Other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="teamSize"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Team Size *</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="bg-gray-900 border-gray-700">
                                  <SelectValue placeholder="Select team size" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="Just Me">Just Me</SelectItem>
                                <SelectItem value="2-5 People">2-5 People</SelectItem>
                                <SelectItem value="6-10 People">6-10 People</SelectItem>
                                <SelectItem value="11-25 People">11-25 People</SelectItem>
                                <SelectItem value="26-50 People">26-50 People</SelectItem>
                                <SelectItem value="50+ People">50+ People</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="monthlyRevenue"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Monthly Revenue *</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="bg-gray-900 border-gray-700">
                                  <SelectValue placeholder="Select revenue range" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="Under ₦100k">Under ₦100k</SelectItem>
                                <SelectItem value="₦100k - ₦500k">₦100k - ₦500k</SelectItem>
                                <SelectItem value="₦500k - ₦1M">₦500k - ₦1M</SelectItem>
                                <SelectItem value="₦1M - ₦5M">₦1M - ₦5M</SelectItem>
                                <SelectItem value="₦5M - ₦10M">₦5M - ₦10M</SelectItem>
                                <SelectItem value="Over ₦10M">Over ₦10M</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="currentChallenges"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Current Challenges *</FormLabel>
                          <FormControl>
                            <Textarea 
                              {...field} 
                              placeholder="What are your biggest business challenges right now? (e.g., losing leads, slow follow-up, manual processes)"
                              className="bg-gray-900 border-gray-700 min-h-[100px]"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="automationGoals"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Automation Goals *</FormLabel>
                          <FormControl>
                            <Textarea 
                              {...field} 
                              placeholder="What would you like to automate? What results are you hoping to achieve?"
                              className="bg-gray-900 border-gray-700 min-h-[100px]"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="preferredTime"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Preferred Call Time</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-gray-900 border-gray-700">
                                <SelectValue placeholder="When works best for you?" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Morning (9AM - 12PM)">Morning (9AM - 12PM)</SelectItem>
                              <SelectItem value="Afternoon (12PM - 5PM)">Afternoon (12PM - 5PM)</SelectItem>
                              <SelectItem value="Evening (5PM - 8PM)">Evening (5PM - 8PM)</SelectItem>
                              <SelectItem value="Flexible">I'm Flexible</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Additional Message</FormLabel>
                          <FormControl>
                            <Textarea 
                              {...field} 
                              placeholder="Anything else you'd like us to know?"
                              className="bg-gray-900 border-gray-700"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full bg-red-600 hover:bg-red-700 text-white py-6 text-lg font-semibold transition-all duration-300 hover:scale-105 luxury-shadow"
                    >
                      {isSubmitting ? 'Booking Your Consultation...' : 'Book Free Consultation'}
                    </Button>
                    
                    <p className="text-sm text-gray-400 text-center">
                      No spam, no commitments. We respect your time and privacy.
                    </p>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
