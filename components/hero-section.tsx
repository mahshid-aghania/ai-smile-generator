import { Sparkles, Star, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background glow effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-primary/4 blur-3xl" />
        <div className="absolute top-20 right-10 w-64 h-64 rounded-full bg-gold/3 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — copy */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              <span>AI Smile Design Technology</span>
            </div>

            {/* Headline */}
            <div className="space-y-3">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
                See Your Future Smile in{" "}
                <span className="text-primary">Seconds</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
                Upload your smile photo and explore possible smile makeover previews
                with Dentin Family Dentistry in Vaughan.
              </p>
            </div>

            {/* Trust signals */}
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Star className="w-4 h-4 fill-gold text-gold" />
                <span>5-Star Rated Clinic</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <ShieldCheck className="w-4 h-4 text-primary" />
                <span>Serving Vaughan Since 2005</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#generator">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 w-full sm:w-auto shadow-lg shadow-primary/25"
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  Try Smile Generator
                </Button>
              </a>
              <Button
                size="lg"
                variant="outline"
                className="border-border hover:border-primary hover:text-primary text-foreground px-8 w-full sm:w-auto"
              >
                Book a Consultation
              </Button>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border/50">
              <div>
                <p className="text-2xl font-bold text-foreground font-serif">2,500+</p>
                <p className="text-xs text-muted-foreground leading-relaxed">Smile Makeovers</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground font-serif">20+</p>
                <p className="text-xs text-muted-foreground leading-relaxed">Years Experience</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary font-serif">98%</p>
                <p className="text-xs text-muted-foreground leading-relaxed">Patient Satisfaction</p>
              </div>
            </div>
          </div>

          {/* Right — hero image */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md">
              {/* Glow ring */}
              <div className="absolute -inset-4 rounded-2xl bg-primary/10 blur-2xl" />
              <div className="relative rounded-2xl overflow-hidden border border-primary/20 shadow-2xl shadow-primary/10">
                <Image
                  src="/images/hero-smile.jpg"
                  alt="Beautiful smile transformation at Dentin Family Dentistry Vaughan"
                  width={560}
                  height={600}
                  className="w-full object-cover"
                  priority
                />
                {/* Overlay badge */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-background/90 backdrop-blur-sm border border-border rounded-xl px-4 py-3 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-gold font-medium">AI-Powered Preview</p>
                      <p className="text-xs text-muted-foreground">Personalized smile design simulation</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
