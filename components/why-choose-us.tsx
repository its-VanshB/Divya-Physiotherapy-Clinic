"use client"

import { Users, MonitorCog, Heart, GraduationCap } from "lucide-react"
import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll"

const reasons = [
  {
    icon: Users,
    title: "Expert Team",
    description:
      "Our team comprises highly trained and experienced physiotherapists and therapists dedicated to delivering exceptional care. Their expertise in treating musculoskeletal conditions, coupled with a compassionate approach, ensures patients receive the best possible outcomes.",
  },
  {
    icon: MonitorCog,
    title: "State-of-the-Art Facilities",
    description:
      "Equipped with advanced physiotherapy equipment and laser therapy technology, our modern infrastructure enables the delivery of cutting-edge treatments, ensuring patients receive high-quality care in a comfortable environment.",
  },
  {
    icon: Heart,
    title: "Patient-Centric Approach",
    description:
      "Our philosophy revolves around individualized care and attention to each patient's unique needs. From the initial assessment to personalized treatment plans, we prioritize open communication and collaboration.",
  },
  {
    icon: GraduationCap,
    title: "Empowering Through Education",
    description:
      "We are committed to empowering patients through education, providing valuable guidance on self-care practices, exercises, and lifestyle modifications that complement in-clinic treatments for long-term well-being.",
  },
]

export function WhyChooseUs() {
  const { ref, isVisible } = useAnimateOnScroll()

  return (
    <section id="why-us" className="py-20 lg:py-28">
      <div ref={ref} className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-14 text-center">
          <p
            className={`mb-2 text-sm font-semibold uppercase tracking-wider text-primary ${
              isVisible ? "animate-fade-in" : "opacity-0"
            }`}
          >
            Why Choose Us
          </p>
          <h2
            className={`mb-4 font-serif text-3xl font-bold text-foreground lg:text-4xl ${
              isVisible ? "animate-fade-in-up" : "opacity-0"
            }`}
          >
            What Sets Us Apart
          </h2>
          <p
            className={`mx-auto max-w-2xl text-muted-foreground ${
              isVisible ? "animate-fade-in-up" : "opacity-0"
            }`}
          >
            With over 11 years of dedicated service, we have built a reputation
            for excellence in physiotherapy and laser therapy in Meerut.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              className={`flex gap-5 rounded-xl border border-border p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-md ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{
                animationDelay: isVisible ? `${index * 100}ms` : undefined,
              }}
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                <reason.icon className="h-7 w-7 text-primary" />
              </div>
              <div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  {reason.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
