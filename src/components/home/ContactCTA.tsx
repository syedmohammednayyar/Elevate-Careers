"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { COMPANY } from "@/lib/constants";

export function ContactCTA() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="relative overflow-hidden rounded-3xl gradient-hero px-8 py-16 text-center sm:px-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <div className="relative">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Ready to Elevate Your Career?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-slate-300">
              Book a free consultation with our career experts and take the first step
              toward your dream job.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button href="/contact" variant="accent" size="lg">
                Book Free Consultation
                <ArrowRight className="h-5 w-5" />
              </Button>
              <a
                href={`mailto:${COMPANY.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-4 text-white hover:bg-white/10"
              >
                <Mail className="h-5 w-5" />
                {COMPANY.email}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
