"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { ArrowRight, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { NetworkBackground } from "@/components/network-background"

const roles = ["Trader", "Creative Developer", "Accounting Student", "Content Creator", "Video Editor"]

export function HeroSection() {
  const [displayText, setDisplayText] = useState("")
  const [roleIndex, setRoleIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = roles[roleIndex]
    
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentRole.length) {
          setDisplayText(currentRole.slice(0, displayText.length + 1))
        } else {
          setTimeout(() => setIsDeleting(true), 2000)
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1))
        } else {
          setIsDeleting(false)
          setRoleIndex((prev) => (prev + 1) % roles.length)
        }
      }
    }, isDeleting ? 60 : 120)

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, roleIndex])

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-14 overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <NetworkBackground />
      
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-20 w-full">
        <div className="flex flex-col-reverse md:flex-row items-center gap-8 md:gap-16">
          {/* Content */}
          <div className="flex-1 text-center md:text-left">
            <p className="text-accent font-bold text-xl mb-2">Hi There, I am</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground mb-2 text-balance">
              Ahmad Mudzaky <span className="text-accent">Alfarizy</span>
            </h1>
            <p className="text-muted-foreground mb-2">Nickname: <span className="font-semibold text-foreground">Kyy</span></p>
            <div className="h-10 mb-4">
              <span className="text-lg md:text-xl font-medium text-foreground">
                I am <span className="text-accent font-semibold">{displayText}</span>
                <span className="animate-pulse text-accent">|</span>
              </span>
            </div>
            <p className="text-muted-foreground text-sm md:text-base mb-6 max-w-lg mx-auto md:mx-0">
              Accounting Student | Trader | Creative Developer
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8">
                <a href="#about">
                  About Me
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button variant="outline" asChild className="rounded-full px-8 border-foreground/20">
                <a href="#contact">
                  <Download className="mr-2 h-4 w-4" />
                  Hire Me
                </a>
              </Button>
            </div>
            
            {/* Social Icons */}
            <div className="flex items-center justify-center md:justify-start gap-3 mt-6">
              <a
                href="https://www.tiktok.com/@kyypricealch"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#1a1a2e] text-white flex items-center justify-center hover:bg-secondary transition-colors"
                aria-label="TikTok"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
              </a>
              <a
                href="https://www.instagram.com/ahmd.mdzaky"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#1a1a2e] text-white flex items-center justify-center hover:bg-secondary transition-colors"
                aria-label="Instagram"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/ahmad-mudzaky-alfarizy"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#1a1a2e] text-white flex items-center justify-center hover:bg-secondary transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Image */}
          <div className="flex-shrink-0">
            <div className="relative">
              <div className="w-56 h-56 md:w-72 md:h-72 rounded-full border-4 border-[#1a1a2e] overflow-hidden shadow-2xl">
                <Image
                  src="https://dull-green-gusjne6tl1.edgeone.app/LTVA2bv.jpeg"
                  alt="Ahmad Mudzaky Alfarizy - Kyy"
                  width={288}
                  height={288}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
              {/* Decorative ring */}
              <div className="absolute inset-0 -m-2 rounded-full border-2 border-dashed border-primary/30 animate-spin" style={{ animationDuration: "20s" }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
