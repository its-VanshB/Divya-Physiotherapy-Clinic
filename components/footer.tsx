import { MapPin, Phone, Clock } from "lucide-react"

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
]

const serviceLinks = [
  "PIVD Treatment",
  "Knee Care",
  "Hand Therapy",
  "Laser Therapy",
  "Knee Pain Physiotherapy",
  "All Physiotherapy Treatments",
]

export function Footer() {
  return (
    <footer className="bg-foreground text-background/80">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <span className="text-lg font-bold text-primary-foreground">
                  D
                </span>
              </div>
              <div>
                <p className="text-sm font-bold text-background">
                  Divya Physiotherapy
                </p>
                <p className="text-xs text-background/60">
                  {"& LASER Therapy Center"}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-background/60">
              Leading destination for comprehensive physiotherapy and laser
              therapy services in Meerut, with over 11 years of trusted
              healthcare excellence.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-background">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-background/60 transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-background">
              Our Services
            </h3>
            <ul className="space-y-2">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-sm text-background/60 transition-colors hover:text-primary"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-background">
              Contact Info
            </h3>
            <div className="space-y-4">
              <div className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <p className="text-sm text-background/60">
                  Near J P Hospital, Main Rohota Road, Garh Rd, Meerut-250002,
                  UP
                </p>
              </div>
              <div className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <a
                  href="tel:+911234567890"
                  className="text-sm text-background/60 transition-colors hover:text-primary"
                >
                  Call for Appointment
                </a>
              </div>
              <div className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <p className="text-sm text-background/60">
                  Mon - Sun: 10 AM - 8 PM
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-background/10 pt-8 text-center">
          <p className="text-sm text-background/40">
            {"© 2026 Divya Physiotherapy & LASER Therapy Center. All rights reserved."}
          </p>
        </div>
      </div>
    </footer>
  )
}
