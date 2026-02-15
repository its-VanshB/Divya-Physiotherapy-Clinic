"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll"

const faqs = [
  {
    question: "Can a physiotherapist run a private practice?",
    answer:
      "Yes, physiotherapists can open their own private practice or choose to work in a hospital or healthcare centre. Divya Physiotherapy & LASER Therapy Center is a well-established private practice serving patients in Meerut and surrounding areas.",
  },
  {
    question:
      "Does Divya Physiotherapy & LASER Therapy Center offer treatment at home?",
    answer:
      "Yes, we provide home visit facilities to patients with severe conditions who are unable to travel to the clinic. You can reach out to us for more details on home visit availability and scheduling.",
  },
  {
    question:
      "How can I book an appointment at Divya Physiotherapy & LASER Therapy Center?",
    answer:
      "You can book an appointment by calling us during our working hours: Monday through Sunday, 10:00 AM to 8:00 PM. You can also visit us directly at our clinic on Garh Road, Meerut.",
  },
  {
    question: "What are the different treatment methods used?",
    answer:
      "Our treatment methods include stretches and exercise, mobilisation, magnetic therapy, hydrotherapy, and more. We also use mechanical and electrotherapy devices along with advanced laser therapy equipment for comprehensive treatment.",
  },
  {
    question: "Can physiotherapists perform surgery?",
    answer:
      "No, physiotherapists cannot perform surgeries. They come into the picture primarily pre-operation and post-operation in order to restore natural bodily movement and function through non-invasive therapeutic techniques.",
  },
  {
    question: "What are the working hours of the clinic?",
    answer:
      "We are open 7 days a week, from Monday to Sunday, 10:00 AM to 8:00 PM. We believe in providing accessible healthcare to all our patients throughout the week.",
  },
]

export function FAQ() {
  const { ref, isVisible } = useAnimateOnScroll()

  return (
    <section id="faq" className="py-20 lg:py-28">
      <div ref={ref} className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="mb-14 text-center">
            <p
              className={`mb-2 text-sm font-semibold uppercase tracking-wider text-primary ${
                isVisible ? "animate-fade-in" : "opacity-0"
              }`}
            >
              FAQ
            </p>
            <h2
              className={`mb-4 font-serif text-3xl font-bold text-foreground lg:text-4xl ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
            >
              Frequently Asked Questions
            </h2>
            <p
              className={`text-muted-foreground ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
            >
              Find answers to common questions about our services, treatments,
              and clinic operations.
            </p>
          </div>

          <Accordion
            type="single"
            collapsible
            className={`${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
          >
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-foreground hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
