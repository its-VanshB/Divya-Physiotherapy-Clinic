"use client"

import { MapPin, Phone, Clock, Mail, Navigation } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll"

const contactDetails = [
  {
    icon: MapPin,
    label: "Address",
    value:
      "Near J P Hospital, Near Saharan Medical Store, Main Rohota Road, Main City, Garh Rd, Meerut-250002, Uttar Pradesh",
    href: "https://maps.google.com/?q=Divya+Physiotherapy+LASER+Therapy+Center+Meerut",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "Call for Appointment",
    href: "tel:+911234567890",
  },
  {
    icon: Clock,
    label: "Working Hours",
    value: "Monday - Sunday: 10:00 AM - 8:00 PM",
    href: null,
  },
  {
    icon: Mail,
    label: "Email",
    value: "Send Enquiry by Email",
    href: "mailto:info@divyaphysiotherapy.com",
  },
]

export function Contact() {
  const { ref, isVisible } = useAnimateOnScroll()

  return (
    <section id="contact" className="bg-secondary py-20 lg:py-28">
      <div ref={ref} className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-14 text-center">
          <p
            className={`mb-2 text-sm font-semibold uppercase tracking-wider text-primary ${
              isVisible ? "animate-fade-in" : "opacity-0"
            }`}
          >
            Contact Us
          </p>
          <h2
            className={`mb-4 font-serif text-3xl font-bold text-foreground lg:text-4xl ${
              isVisible ? "animate-fade-in-up" : "opacity-0"
            }`}
          >
            Get in Touch
          </h2>
          <p
            className={`mx-auto max-w-2xl text-muted-foreground ${
              isVisible ? "animate-fade-in-up" : "opacity-0"
            }`}
          >
            Ready to start your journey to recovery? Reach out to us to book an
            appointment or learn more about our services.
          </p>
        </div>

        <div
          className={`grid gap-8 lg:grid-cols-2 ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <div className="space-y-6">
            {contactDetails.map((detail) => (
              <div
                key={detail.label}
                className="flex gap-4 rounded-xl border border-border bg-background p-5 transition-all duration-300 hover:shadow-md"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <detail.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {detail.label}
                  </p>
                  {detail.href ? (
                    <a
                      href={detail.href}
                      target={
                        detail.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        detail.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="text-foreground transition-colors hover:text-primary"
                    >
                      {detail.value}
                    </a>
                  ) : (
                    <p className="text-foreground">{detail.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-6">
            <div className="overflow-hidden rounded-xl border border-border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3489.7!2d77.7!3d28.98!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDU4JzQ4LjAiTiA3N8KwNDInMDAuMCJF!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="280"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Divya Physiotherapy & LASER Therapy Center Location"
                className="grayscale transition-all duration-300 hover:grayscale-0"
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild className="flex-1">
                <a
                  href="https://maps.google.com/?q=Divya+Physiotherapy+LASER+Therapy+Center+Garh+Rd+Meerut"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Navigation className="mr-2 h-4 w-4" />
                  Get Directions
                </a>
              </Button>
              <Button asChild variant="outline" className="flex-1">
                <a href="tel:+911234567890">
                  <Phone className="mr-2 h-4 w-4" />
                  Call Now
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
