"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICES } from "@/lib/constants";
import { getIcon } from "@/lib/icons";

export function ServicesOverview() {
  return (
    <AnimatedSection id="services" className="gradient-mesh py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Our Services"
          title="Everything You Need to Land Your Dream Role"
          description="Structured programs designed for students, freshers, and professionals at every career stage."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {SERVICES.map((service) => {
            const Icon = getIcon(service.icon);
            return (
              <AnimatedItem key={service.id}>
                <GlassCard className="h-full">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold text-secondary">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>
                </GlassCard>
              </AnimatedItem>
            );
          })}
        </div>

        <AnimatedItem className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-semibold text-primary hover:gap-3 transition-all"
          >
            View all programs
            <ArrowRight className="h-5 w-5" />
          </Link>
        </AnimatedItem>
      </div>
    </AnimatedSection>
  );
}
