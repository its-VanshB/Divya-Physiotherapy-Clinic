"use client"

import { Star, Quote } from "lucide-react"
import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll"

const reviews = [
  {
    name: "Shweta Rathore",
    date: "22 Sept 2018",
    rating: 5,
    text: "Excellent treatment and very professional staff. Highly recommended for anyone dealing with physiotherapy needs. The care and attention to detail is outstanding.",
  },
  {
    name: "Vikas Kumar",
    date: "03 Jul 2017",
    rating: 5,
    text: "One of the best physiotherapy centers in Meerut. The team is knowledgeable and the facilities are top-notch. I recovered much faster than expected.",
  },
  {
    name: "Ankita Patel",
    date: "27 Jun 2019",
    rating: 5,
    text: "Very good experience. The treatment approach is systematic and effective. Dr. Akshay Bhardwaj is very skilled and takes time to understand each patient's condition.",
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < rating
              ? "fill-amber-400 text-amber-400"
              : "fill-muted text-muted"
          }`}
        />
      ))}
    </div>
  )
}

export function Testimonials() {
  const { ref, isVisible } = useAnimateOnScroll()

  return (
    <section id="reviews" className="bg-secondary py-20 lg:py-28">
      <div ref={ref} className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-14 text-center">
          <p
            className={`mb-2 text-sm font-semibold uppercase tracking-wider text-primary ${
              isVisible ? "animate-fade-in" : "opacity-0"
            }`}
          >
            Patient Reviews
          </p>
          <h2
            className={`mb-4 font-serif text-3xl font-bold text-foreground lg:text-4xl ${
              isVisible ? "animate-fade-in-up" : "opacity-0"
            }`}
          >
            What Our Patients Say
          </h2>
          <div
            className={`flex items-center justify-center gap-2 ${
              isVisible ? "animate-fade-in-up" : "opacity-0"
            }`}
          >
            <div className="flex items-center gap-1 rounded-full bg-primary px-4 py-1.5">
              <Star className="h-4 w-4 fill-primary-foreground text-primary-foreground" />
              <span className="text-sm font-bold text-primary-foreground">
                4.8
              </span>
            </div>
            <span className="text-sm text-muted-foreground">
              Based on 389 ratings
            </span>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((review, index) => (
            <div
              key={review.name}
              className={`relative rounded-xl border border-border bg-background p-6 transition-all duration-300 hover:shadow-md ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{
                animationDelay: isVisible ? `${index * 150}ms` : undefined,
              }}
            >
              <Quote className="absolute right-6 top-6 h-8 w-8 text-primary/10" />
              <div className="mb-4">
                <StarRating rating={review.rating} />
              </div>
              <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                {`"${review.text}"`}
              </p>
              <div className="flex items-center justify-between border-t border-border pt-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <span className="text-sm font-semibold text-primary">
                      {review.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {review.name}
                    </p>
                    <p className="text-xs text-muted-foreground">Patient</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">{review.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
