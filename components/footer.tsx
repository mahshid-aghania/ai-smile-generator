import { MapPin, Phone, Mail, Clock } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="space-y-4 lg:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm font-serif">D</span>
              </div>
              <div>
                <p className="text-foreground font-semibold text-sm font-sans">Dentin Family</p>
                <p className="text-gold text-xs tracking-widest uppercase">Dentistry</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Premium cosmetic and family dental care in the heart of Vaughan, Ontario.
            </p>
          </div>

          {/* Treatments */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider">Treatments</h4>
            <ul className="space-y-2">
              {["Dental Implants", "Porcelain Veneers", "Invisalign", "Teeth Whitening", "Composite Bonding", "Smile Makeover"].map((item) => (
                <li key={item}>
                  <a href="#treatments" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>1234 Major Mackenzie Dr W,<br />Vaughan, ON L6A 1R1</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                <a href="tel:+19058324444" className="hover:text-primary transition-colors">(905) 832-4444</a>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                <a href="mailto:info@dentinfamily.ca" className="hover:text-primary transition-colors">info@dentinfamily.ca</a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider">Office Hours</h4>
            <ul className="space-y-2">
              {[
                { day: "Mon – Thu", hours: "8:00 AM – 7:00 PM" },
                { day: "Friday", hours: "8:00 AM – 5:00 PM" },
                { day: "Saturday", hours: "9:00 AM – 3:00 PM" },
                { day: "Sunday", hours: "Closed" },
              ].map((h) => (
                <li key={h.day} className="flex items-center gap-2 text-sm">
                  <Clock className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                  <span className="text-muted-foreground">{h.day}:</span>
                  <span className={h.day === "Sunday" ? "text-muted-foreground/60" : "text-foreground"}>{h.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="border-t border-border pt-6 space-y-3">
          <p className="text-xs text-muted-foreground/70 leading-relaxed">
            <span className="text-gold font-medium">Disclaimer:</span> This AI Smile Preview tool is for educational and visualization purposes only.
            Actual results vary by patient and require a professional dental consultation. Images generated are simulations and do not represent
            guaranteed outcomes. Please consult a qualified dental professional before undergoing any dental procedure.
          </p>
          <p className="text-xs text-muted-foreground/50">
            © {new Date().getFullYear()} Dentin Family Dentistry. All rights reserved. | Vaughan, Ontario, Canada.
          </p>
        </div>
      </div>
    </footer>
  )
}
