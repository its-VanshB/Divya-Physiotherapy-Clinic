"use client"

import Image from "next/image"
import { Award, Users, Clock, Activity } from "lucide-react"
import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll"

const stats = [
  { icon: Award, value: "11+", label: "Years Experience" },
  { icon: Users, value: "389+", label: "Happy Patients" },
  { icon: Clock, value: "7 Days", label: "Week Open" },
  { icon: Activity, value: "6+", label: "Specializations" },
]

export function About() {
  const { ref, isVisible } = useAnimateOnScroll()

  return (
    <section id="about" className="py-20 lg:py-28">
      <div ref={ref} className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div
            className={`relative ${
              isVisible ? "animate-slide-in-left" : "opacity-0"
            }`}
          >
            <div className="relative aspect-[1/1] overflow-hidden rounded-2xl">
              <Image
                src="/about.png"
                alt="Physiotherapy treatment session at Divya Physiotherapy Center"
                fill
                className="object-contain"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden rounded-xl bg-primary p-6 text-primary-foreground shadow-lg lg:block">
              <p className="text-3xl font-bold">4.8</p>
              <p className="text-sm opacity-90">Star Rating</p>
            </div>
          </div>

          <div
            className={`${
              isVisible ? "animate-slide-in-right" : "opacity-0"
            }`}
          >
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">
              About Us
            </p>
            <h2 className="mb-6 font-serif text-3xl font-bold text-foreground lg:text-4xl">
              <span className="text-balance">
                Comprehensive Physiotherapy & Laser Therapy in Meerut
              </span>
            </h2>
            <p className="mb-4 leading-relaxed text-muted-foreground">
              Divya Physiotherapy & LASER Therapy Center is a leading
              destination for comprehensive physiotherapy and laser therapy
              services, catering to individuals seeking relief from a wide range
              of musculoskeletal conditions.
            </p>
            <p className="mb-8 leading-relaxed text-muted-foreground">
              With a commitment to delivering exceptional care, our team of
              skilled professionals ensures that each patient receives
              personalized attention and tailored treatment plans. Our modern
              infrastructure enables the delivery of cutting-edge treatments in
              a comfortable environment.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center gap-3 rounded-lg bg-secondary p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <stat.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-foreground">
                      {stat.value}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
