"use client";

import { motion } from "framer-motion";
import { ArrowRight, GraduationCap, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { LeadForm } from "@/components/contact/LeadForm";
import { COMPANY } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden gradient-hero pt-28 pb-16">
      <div className="absolute inset-0 grid-pattern opacity-25" />
      <div className="absolute top-1/3 left-1/4 h-80 w-80 rounded-full bg-primary/25 blur-[100px]" />
      <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-accent/15 blur-[80px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300"
            >
              <Sparkles className="h-4 w-4 text-accent" />
              India&apos;s trusted career development partner
            </motion.div>

            <motion.h1
              className="text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <span className="block">{COMPANY.tagline.split(". ")[0]}.</span>
              <span className="text-gradient block">{COMPANY.tagline.split(". ")[1]}</span>
            </motion.h1>

            <motion.p
              className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {COMPANY.description}
            </motion.p>

            <motion.div
              className="mt-8 flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Button href="/contact" variant="accent" size="lg">
                Start Your Journey
                <ArrowRight className="h-5 w-5" />
              </Button>
              <Button
                href="/services"
                variant="outline"
                size="lg"
                className="border-white/20 bg-white/5 text-white hover:bg-white/10"
              >
                <GraduationCap className="h-5 w-5" />
                Explore Services
              </Button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="lg:pl-4"
          >
            <LeadForm compact />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
