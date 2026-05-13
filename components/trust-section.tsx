import { MapPin, Star, Users, Award, Clock, Smile } from "lucide-react"
import { Button } from "@/components/ui/button"

const SERVICES = [
  {
    icon: Smile,
    title: "Cosmetic Dentistry in Vaughan",
    description:
      "Dentin Family Dentistry is Vaughan's trusted cosmetic dental clinic, offering world-class smile enhancement treatments tailored to every patient.",
  },
  {
    icon: Award,
    title: "Dental Implants in Vaughan",
    description:
      "Our experienced implantologists use the latest techniques to deliver permanent, natural-looking dental implants with outstanding success rates.",
  },
  {
    icon: Star,
    title: "Dental Veneers in Vaughan",
    description:
      "Transform your smile with custom porcelain or composite veneers crafted in our state-of-the-art facility for a flawless result.",
  },
  {
    icon: Users,
    title: "Invisalign in Vaughan",
    description:
      "As a certified Invisalign provider, we offer personalized clear aligner treatment plans that fit your lifestyle and timeline.",
  },
  {
    icon: Clock,
    title: "Smile Makeover Consultations",
    description:
      "Book a comprehensive smile makeover consultation and discover which combination of treatments will achieve your dream smile.",
  },
  {
    icon: MapPin,
    title: "Serving All of Vaughan",
    description:
      "Conveniently located in Vaughan, we welcome patients from Woodbridge, Maple, Kleinburg, Thornhill, and the surrounding GTA.",
  },
]

const REVIEWS = [
  {
    name: "Sarah M.",
    rating: 5,
    text: "My veneers look absolutely stunning. I can't stop smiling! The team at Dentin made the whole experience seamless and comfortable.",
  },
  {
    name: "James T.",
    rating: 5,
    text: "Got dental implants here and the result is incredible — feels completely natural. Highly recommend to anyone in Vaughan.",
  },
  {
    name: "Priya K.",
    rating: 5,
    text: "The AI smile preview was a game changer! Seeing my potential smile before committing made the decision so easy.",
  },
]

export function TrustSection() {
  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Services grid */}
        <div>
          <div className="text-center mb-14">
            <span className="text-primary text-sm font-medium tracking-widest uppercase">Our Expertise</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mt-3 mb-4 text-balance">
              Premium Dental Care in Vaughan
            </h2>
            <p className="text-muted-foreground leading-relaxed max-w-xl mx-auto">
              From routine care to complete smile transformations, our team delivers exceptional results for every patient.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s) => (
              <div
                key={s.title}
                className="bg-card border border-border rounded-2xl p-6 hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 group"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <s.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-serif font-bold text-foreground text-base mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews */}
        <div>
          <div className="text-center mb-10">
            <span className="text-primary text-sm font-medium tracking-widest uppercase">Patient Reviews</span>
            <h2 className="font-serif text-3xl font-bold text-foreground mt-3 text-balance">
              What Our Patients Say
            </h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {REVIEWS.map((r) => (
              <div
                key={r.name}
                className="bg-card border border-border rounded-2xl p-6 flex flex-col gap-4 hover:border-gold/40 transition-all duration-300"
              >
                <div className="flex gap-1">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1 italic">&ldquo;{r.text}&rdquo;</p>
                <div className="flex items-center gap-2 pt-2 border-t border-border">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm">
                    {r.name[0]}
                  </div>
                  <span className="text-sm font-medium text-foreground">{r.name}</span>
                  <span className="ml-auto">
                    <MapPin className="w-3.5 h-3.5 text-muted-foreground" />
                  </span>
                  <span className="text-xs text-muted-foreground">Vaughan, ON</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA Banner */}
        <div className="relative rounded-3xl overflow-hidden border border-primary/30 bg-card p-10 sm:p-16 text-center">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-64 bg-primary/8 blur-3xl rounded-full" />
          </div>
          <div className="relative space-y-5">
            <span className="inline-block text-gold text-sm font-medium tracking-widest uppercase">
              Dentin Family Dentistry — Vaughan
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground text-balance">
              Ready to Transform Your Smile?
            </h2>
            <p className="text-muted-foreground leading-relaxed max-w-lg mx-auto">
              Book a complimentary smile consultation with our expert team in Vaughan. No commitment, just clarity on your
              path to a perfect smile.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-10 shadow-lg shadow-primary/25"
              >
                Book a Free Consultation
              </Button>
              <a href="tel:+19058324444">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-border hover:border-gold hover:text-gold text-foreground px-10 w-full sm:w-auto"
                >
                  Call (905) 832-4444
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
