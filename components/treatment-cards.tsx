import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

interface Treatment {
  id: string
  name: string
  description: string
  beforeSrc: string
  afterSrc: string
  tag: string
}

const TREATMENTS: Treatment[] = [
  {
    id: "implants",
    name: "Dental Implants",
    description: "Permanent, natural-looking tooth replacements that restore full function and confidence.",
    beforeSrc: "/images/implants-before.jpg",
    afterSrc: "/images/implants-after.jpg",
    tag: "Most Popular",
  },
  {
    id: "veneers",
    name: "Dental Veneers",
    description: "Ultra-thin porcelain shells crafted to perfect shape, colour, and symmetry.",
    beforeSrc: "/images/veneers-before.jpg",
    afterSrc: "/images/veneers-after.jpg",
    tag: "Celebrity Choice",
  },
  {
    id: "invisalign",
    name: "Invisalign",
    description: "Straighten your smile discreetly with virtually invisible removable aligners.",
    beforeSrc: "/images/invisalign-before.jpg",
    afterSrc: "/images/invisalign-after.jpg",
    tag: "No Metal Braces",
  },
  {
    id: "whitening",
    name: "Teeth Whitening",
    description: "Professional-grade whitening to brighten your smile multiple shades in one visit.",
    beforeSrc: "/images/whitening-before.jpg",
    afterSrc: "/images/whitening-after.jpg",
    tag: "Same-Day Results",
  },
  {
    id: "bonding",
    name: "Composite Bonding",
    description: "Repair chips, cracks, and gaps with natural-looking tooth-coloured resin.",
    beforeSrc: "/images/bonding-before.jpg",
    afterSrc: "/images/bonding-after.jpg",
    tag: "Minimal Prep",
  },
  {
    id: "makeover",
    name: "Full Smile Makeover",
    description: "A comprehensive transformation combining multiple treatments for your ideal smile.",
    beforeSrc: "/images/makeover-before.jpg",
    afterSrc: "/images/makeover-after.jpg",
    tag: "Total Transformation",
  },
]

function TreatmentCard({ treatment }: { treatment: Treatment }) {
  return (
    <div className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/40 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 flex flex-col">
      {/* Before / After images */}
      <div className="grid grid-cols-2 divide-x divide-border relative">
        <div className="relative overflow-hidden">
          <div className="absolute top-2 left-2 z-10 bg-background/80 backdrop-blur-sm text-xs font-medium text-muted-foreground px-2 py-0.5 rounded-full">
            Before
          </div>
          <Image
            src={treatment.beforeSrc}
            alt={`${treatment.name} before treatment`}
            width={300}
            height={220}
            className="w-full h-40 object-cover"
          />
        </div>
        <div className="relative overflow-hidden">
          <div className="absolute top-2 right-2 z-10 bg-primary/90 backdrop-blur-sm text-xs font-medium text-primary-foreground px-2 py-0.5 rounded-full">
            After
          </div>
          <Image
            src={treatment.afterSrc}
            alt={`${treatment.name} after treatment`}
            width={300}
            height={220}
            className="w-full h-40 object-cover"
          />
        </div>
        {/* Divider icon */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-primary flex items-center justify-center shadow-lg z-10">
          <ArrowRight className="w-3.5 h-3.5 text-primary-foreground" />
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1 gap-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-serif font-bold text-foreground text-lg leading-snug">{treatment.name}</h3>
          <span className="text-xs px-2 py-1 rounded-full bg-accent text-accent-foreground font-medium whitespace-nowrap flex-shrink-0">
            {treatment.tag}
          </span>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed flex-1">{treatment.description}</p>
        <Button
          size="sm"
          className="w-full mt-auto bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground border border-primary/30 hover:border-primary transition-all duration-200 font-semibold"
        >
          Book a Consultation
        </Button>
      </div>
    </div>
  )
}

export function TreatmentCards() {
  return (
    <section id="treatments" className="py-24 px-4 sm:px-6 lg:px-8 bg-secondary/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-primary text-sm font-medium tracking-widest uppercase">Before &amp; After Gallery</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mt-3 mb-4 text-balance">
            Real Smile Transformations
          </h2>
          <p className="text-muted-foreground leading-relaxed max-w-xl mx-auto">
            See the life-changing results our patients in Vaughan experience with our cosmetic dental treatments.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TREATMENTS.map((t) => (
            <TreatmentCard key={t.id} treatment={t} />
          ))}
        </div>
      </div>
    </section>
  )
}
