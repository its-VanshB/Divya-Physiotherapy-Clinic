"use client"

import {
  Activity,
  Bone,
  Hand,
  Zap,
  HeartPulse,
  Stethoscope,
} from "lucide-react"
import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll"

const services = [
  {
    icon: Bone,
    title: "PIVD Treatment",
    description:
      "Specialized treatments for Prolapsed Intervertebral Disc, focusing on alleviating pain and discomfort through a combination of physiotherapy techniques and laser therapy for improved mobility.",
  },
  {
    icon: Activity,
    title: "Knee Care",
    description:
      "Comprehensive knee care services addressing a wide spectrum of knee-related issues, including rehabilitation post-injury, arthritis management, and post-operative recovery.",
  },
  {
    icon: HeartPulse,
    title: "All Physiotherapy Treatments",
    description:
      "A wide array of physiotherapy treatments catering to diverse needs such as sports injuries, back pain, neck pain, and more. Our holistic approach focuses on restoring optimal physical function.",
  },
  {
    icon: Hand,
    title: "Hand Therapy",
    description:
      "Specialized hand therapy services for hand-related injuries or conditions, focusing on improving hand function, reducing pain, and enhancing dexterity through targeted rehabilitation.",
  },
  {
    icon: Stethoscope,
    title: "Knee Pain Physiotherapy",
    description:
      "Dedicated programs for individuals suffering from knee pain, utilizing evidence-based physiotherapy interventions to address the underlying causes of pain and discomfort.",
  },
  {
    icon: Zap,
    title: "Laser Therapy",
    description:
      "Advanced laser therapy treatments utilizing state-of-the-art equipment for pain management, tissue repair, and accelerated healing across a range of musculoskeletal conditions.",
  },
]

export function Services() {
  const { ref, isVisible } = useAnimateOnScroll()

  return (
    <section id="services" className="bg-secondary py-20 lg:py-28">
      <div ref={ref} className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-14 text-center">
          <p
            className={`mb-2 text-sm font-semibold uppercase tracking-wider text-primary ${
              isVisible ? "animate-fade-in" : "opacity-0"
            }`}
          >
            Our Services
          </p>
          <h2
            className={`mb-4 font-serif text-3xl font-bold text-foreground lg:text-4xl ${
              isVisible ? "animate-fade-in-up" : "opacity-0"
            }`}
          >
            Comprehensive Treatment Solutions
          </h2>
          <p
            className={`mx-auto max-w-2xl text-muted-foreground ${
              isVisible ? "animate-fade-in-up" : "opacity-0"
            }`}
          >
            We offer a wide range of physiotherapy and laser therapy services
            tailored to your individual needs, delivered by our expert team of
            professionals.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`group rounded-xl border border-border bg-background p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{
                animationDelay: isVisible ? `${index * 100}ms` : undefined,
              }}
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary">
                <service.icon className="h-6 w-6 text-primary transition-colors group-hover:text-primary-foreground" />
              </div>
              <h3 className="mb-3 text-lg font-semibold text-foreground">
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
