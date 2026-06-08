import type { Metadata } from "next";
import { MapPin, Mail, Clock, Phone } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { LeadForm } from "@/components/contact/LeadForm";
import { GlassCard } from "@/components/ui/GlassCard";
import { FAQ } from "@/components/home/FAQ";
import { COMPANY } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Contact",
  `Contact ${COMPANY.name} for career counseling, resume help, and placement assistance in Bengaluru.`
);

export default function ContactPage() {
  return (
    <>
      <PageHeader
        label="Contact"
        title="Start Your Career Transformation"
        description="Fill out the form and our career advisor will reach out within 24 hours."
      />

      <section className="gradient-mesh py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <LeadForm />
            </div>
            <div className="space-y-6 lg:col-span-2">
              <GlassCard>
                <MapPin className="h-6 w-6 text-primary" />
                <h3 className="mt-4 font-semibold text-secondary">Visit Us</h3>
                <p className="mt-2 text-muted">{COMPANY.location}</p>
              </GlassCard>
              <GlassCard>
                <Mail className="h-6 w-6 text-primary" />
                <h3 className="mt-4 font-semibold text-secondary">Email</h3>
                <a href={`mailto:${COMPANY.email}`} className="mt-2 block text-primary hover:underline">
                  {COMPANY.email}
                </a>
              </GlassCard>
              <GlassCard>
                <Phone className="h-6 w-6 text-primary" />
                <h3 className="mt-4 font-semibold text-secondary">WhatsApp</h3>
                <p className="mt-2 text-muted">Chat with us using the green button on screen</p>
              </GlassCard>
              <GlassCard>
                <Clock className="h-6 w-6 text-primary" />
                <h3 className="mt-4 font-semibold text-secondary">Hours</h3>
                <p className="mt-2 text-muted">
                  Mon – Sat: 9:00 AM – 7:00 PM IST
                </p>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      <FAQ />
    </>
  );
}
