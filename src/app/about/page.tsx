import type { Metadata } from "next";
import { Target, Eye, MapPin, Mail, TrendingUp, Users, Award } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactCTA } from "@/components/home/ContactCTA";
import { COMPANY } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "About Us",
  `Learn about ${COMPANY.name}—India's trusted career development and placement consulting partner.`
);

const values = [
  {
    icon: TrendingUp,
    title: "Growth Mindset",
    desc: "We believe every individual can achieve more with the right guidance.",
  },
  {
    icon: Users,
    title: "Personal Attention",
    desc: "Small cohorts and dedicated mentors—not one-size-fits-all advice.",
  },
  {
    icon: Award,
    title: "Proven Outcomes",
    desc: "5,000+ careers elevated with measurable placement and interview success.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="About Us"
        title="Empowering Careers Across India"
        description={COMPANY.description}
      />

      <AnimatedSection className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <AnimatedItem>
              <GlassCard className="h-full">
                <Target className="h-8 w-8 text-primary" />
                <h2 className="mt-4 text-2xl font-bold text-secondary">Our Mission</h2>
                <p className="mt-4 text-muted leading-relaxed">{COMPANY.mission}</p>
              </GlassCard>
            </AnimatedItem>
            <AnimatedItem>
              <GlassCard className="h-full">
                <Eye className="h-8 w-8 text-accent" />
                <h2 className="mt-4 text-2xl font-bold text-secondary">Our Vision</h2>
                <p className="mt-4 text-muted leading-relaxed">{COMPANY.vision}</p>
              </GlassCard>
            </AnimatedItem>
          </div>

          <div className="mt-20">
            <SectionHeading
              title="Our Core Values"
              description="The principles that guide every counseling session, resume review, and placement referral."
              align="left"
            />
            <div className="grid gap-6 md:grid-cols-3">
              {values.map((v) => (
                <AnimatedItem key={v.title}>
                  <GlassCard>
                    <v.icon className="h-8 w-8 text-primary" />
                    <h3 className="mt-4 font-semibold text-secondary">{v.title}</h3>
                    <p className="mt-2 text-sm text-muted">{v.desc}</p>
                  </GlassCard>
                </AnimatedItem>
              ))}
            </div>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2">
            <AnimatedItem>
              <GlassCard className="flex gap-4">
                <MapPin className="h-6 w-6 shrink-0 text-primary" />
                <div>
                  <h3 className="font-semibold text-secondary">Location</h3>
                  <p className="mt-1 text-muted">{COMPANY.location}</p>
                </div>
              </GlassCard>
            </AnimatedItem>
            <AnimatedItem>
              <GlassCard className="flex gap-4">
                <Mail className="h-6 w-6 shrink-0 text-primary" />
                <div>
                  <h3 className="font-semibold text-secondary">Email</h3>
                  <a href={`mailto:${COMPANY.email}`} className="mt-1 text-primary hover:underline">
                    {COMPANY.email}
                  </a>
                </div>
              </GlassCard>
            </AnimatedItem>
          </div>
        </div>
      </AnimatedSection>

      <ContactCTA />
    </>
  );
}
