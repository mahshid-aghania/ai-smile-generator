"use client"

import { useState } from "react"
import { Menu, X, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm font-serif">D</span>
            </div>
            <div>
              <p className="text-foreground font-semibold text-sm leading-none font-sans">Dentin Family</p>
              <p className="text-gold text-xs leading-none mt-0.5 tracking-widest uppercase">Dentistry</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#generator" className="text-sm text-muted-foreground hover:text-primary transition-colors">Smile Generator</a>
            <a href="#treatments" className="text-sm text-muted-foreground hover:text-primary transition-colors">Treatments</a>
            <a href="#services" className="text-sm text-muted-foreground hover:text-primary transition-colors">Services</a>
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+19058324444"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-gold transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>(905) 832-4444</span>
            </a>
            <Button
              size="sm"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            >
              Book a Consultation
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-foreground"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-card border-t border-border/40 px-4 py-4 space-y-4">
          <a href="#generator" className="block text-sm text-muted-foreground hover:text-primary transition-colors py-1" onClick={() => setIsOpen(false)}>Smile Generator</a>
          <a href="#treatments" className="block text-sm text-muted-foreground hover:text-primary transition-colors py-1" onClick={() => setIsOpen(false)}>Treatments</a>
          <a href="#services" className="block text-sm text-muted-foreground hover:text-primary transition-colors py-1" onClick={() => setIsOpen(false)}>Services</a>
          <a href="tel:+19058324444" className="flex items-center gap-2 text-sm text-gold py-1">
            <Phone className="w-4 h-4" />
            (905) 832-4444
          </a>
          <Button size="sm" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
            Book a Consultation
          </Button>
        </div>
      )}
    </header>
  )
}
