"use client";

import { motion } from "framer-motion";
import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ROADMAP_STEPS } from "@/lib/constants";

export function CareerRoadmap() {
  return (
    <AnimatedSection className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="How It Works"
          title="Your Career Roadmap"
          description="A proven four-step framework used by thousands of students and professionals across India."
        />

        <div className="relative">
          <div className="absolute left-8 top-0 hidden h-full w-0.5 bg-gradient-to-b from-primary via-accent to-primary lg:left-1/2 lg:block lg:-translate-x-1/2" />

          <div className="space-y-12 lg:space-y-16">
            {ROADMAP_STEPS.map((step, i) => (
              <AnimatedItem key={step.step}>
                <div
                  className={`flex flex-col gap-6 lg:flex-row lg:items-center ${
                    i % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  <div className={`flex-1 ${i % 2 === 1 ? "lg:text-right" : ""}`}>
                    <span className="text-sm font-bold text-primary">
                      Step {step.step}
                    </span>
                    <h3 className="mt-1 text-2xl font-bold text-secondary">{step.title}</h3>
                    <p className="mt-3 text-muted leading-relaxed">{step.description}</p>
                  </div>

                  <motion.div
                    className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent text-2xl font-bold text-white shadow-lg shadow-primary/25 lg:mx-8"
                    whileInView={{ scale: [0.9, 1] }}
                    viewport={{ once: true }}
                  >
                    {step.step}
                  </motion.div>

                  <div className="hidden flex-1 lg:block" />
                </div>
              </AnimatedItem>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
