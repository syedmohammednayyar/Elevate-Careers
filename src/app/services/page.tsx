import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { ContactCTA } from "@/components/home/ContactCTA";
import { SERVICES, COMPANY } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";
import { getIcon } from "@/lib/icons";

export const metadata: Metadata = pageMetadata(
  "Services",
  `Career services by ${COMPANY.name}: resume building, counseling, interview prep, LinkedIn, placement, and more.`
);

const benefits = [
  "Expert mentors from top companies",
  "Personalized 1-on-1 sessions",
  "Flexible online scheduling",
  "Proven placement track record",
  "Affordable package options",
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        label="Services"
        title="Career Programs Built for Success"
        description="Comprehensive guidance for every stage—from campus to corner office."
      />

      <section className="py-12">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-2xl font-bold text-secondary">Our Services</h2>
          <p className="mt-4 text-muted">
            Helping students and professionals accelerate their careers through expert guidance, preparation, and placement support.
          </p>

          <div className="mt-6">
            <p className="font-semibold">Ready to Take the Next Step in Your Career?</p>
            <p className="text-muted mt-2">Whether you're a student, fresher, or working professional, Elevate Careers is here to guide you toward better opportunities and long-term career growth.</p>
            <Button href="/contact" variant="accent" className="mt-6">
              Book a Free Consultation
            </Button>
          </div>
        </div>
      </section>

      <AnimatedSection className="gradient-mesh py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {SERVICES.map((service) => {
              const Icon = getIcon(service.icon);
              return (
                <AnimatedItem key={service.id}>
                  <GlassCard className="h-full">
                    <div className="flex gap-5">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent text-white">
                        <Icon className="h-7 w-7" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-secondary">{service.title}</h2>
                        <p className="mt-3 text-muted leading-relaxed">{service.description}</p>
                        <Link
                          href="/contact"
                          className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:gap-2 transition-all"
                        >
                          Enroll now
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </GlassCard>
                </AnimatedItem>
              );
            })}
          </div>

          <AnimatedItem className="mt-16">
            <GlassCard>
              <h3 className="text-xl font-bold text-secondary">Why Choose Our Programs?</h3>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {benefits.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-muted">
                    <CheckCircle className="h-5 w-5 shrink-0 text-accent" />
                    {b}
                  </li>
                ))}
              </ul>
              <Button href="/contact" variant="accent" className="mt-8">
                Get Started Today
              </Button>
            </GlassCard>
          </AnimatedItem>
        </div>
      </AnimatedSection>

      <ContactCTA />
    </>
  );
}
