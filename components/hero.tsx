"use client"

import Image from "next/image"
import { Star, MapPin, Clock, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/hero.png"
          alt="Divya Physiotherapy & LASER Therapy Center treatment room"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-foreground/70" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col items-start justify-center px-4 py-32 lg:px-8">
        <div className="max-w-2xl animate-fade-in-up">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex items-center gap-1 rounded-full bg-primary/20 px-3 py-1.5 backdrop-blur-sm">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span className="text-sm font-semibold text-amber-400">4.8</span>
              <span className="text-sm text-background/80">
                {"(389 Ratings)"}
              </span>
            </div>
            <div className="rounded-full bg-primary/20 px-3 py-1.5 backdrop-blur-sm">
              <span className="text-sm text-background/90">
                11+ Years in Healthcare
              </span>
            </div>
          </div>

          <h1 className="mb-6 font-serif text-4xl font-bold leading-tight text-background md:text-5xl lg:text-6xl">
            <span className="text-balance">
              Your Journey to Recovery Starts Here
            </span>
          </h1>

          <p className="mb-4 text-lg leading-relaxed text-background/80 md:text-xl">
            Divya Physiotherapy & LASER Therapy Center is Meerut{"'"}s leading
            destination for comprehensive physiotherapy and laser therapy
            services.
          </p>

          <div className="mb-8 flex flex-col gap-2 text-sm text-background/70 sm:flex-row sm:items-center sm:gap-4">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4" />
              Garh Rd, Meerut, Uttar Pradesh
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              Open 7 Days: 10 AM - 8 PM
            </span>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button size="lg" asChild className="text-base">
              <a href="#contact">
                Book Appointment
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-background/30 bg-background/10 text-base text-background hover:bg-background/20 hover:text-background"
            >
              <a href="#services">Our Services</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
