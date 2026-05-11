"use client"

import { useState } from "react"
import { Phone, Mail, Send, MessageCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    setIsSubmitting(false)
    setSubmitted(true)
    
    // Reset after 3 seconds
    setTimeout(() => setSubmitted(false), 3000)
    
    // Reset form
    const form = e.target as HTMLFormElement
    form.reset()
  }

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white flex items-center justify-center gap-3">
          <MessageCircle className="h-8 w-8" />
          <span>Get In <span className="text-primary">Touch</span></span>
        </h2>

        <Card className="max-w-2xl mx-auto border-0 bg-white/10 backdrop-blur-sm shadow-xl">
          <CardContent className="p-6 md:p-10">
            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Input
                    type="text"
                    placeholder="Nama lengkap"
                    required
                    className="rounded-lg bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-primary"
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <Input
                    type="email"
                    placeholder="Email"
                    required
                    className="rounded-lg bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-primary"
                    disabled={isSubmitting}
                  />
                </div>
              </div>
              <div>
                <Input
                  type="text"
                  placeholder="Subject"
                  className="rounded-lg bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-primary"
                  disabled={isSubmitting}
                />
              </div>
              <div>
                <Textarea
                  placeholder="Pesan / kerjasama"
                  rows={5}
                  className="rounded-lg bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-primary resize-none"
                  disabled={isSubmitting}
                />
              </div>
              <Button 
                type="submit" 
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  "Mengirim..."
                ) : submitted ? (
                  "Terkirim!"
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Submit
                  </>
                )}
              </Button>
              {submitted && (
                <p className="text-sm text-center text-green-300">
                  Terima kasih! Kyy akan segera reply.
                </p>
              )}
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
