"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, Loader2 } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";

interface LeadFormProps {
  compact?: boolean;
}

export function LeadForm({ compact = false }: LeadFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    await new Promise((r) => setTimeout(r, 1000));
    setStatus("success");
  }

  if (status === "success") {
    return (
      <GlassCard className="py-10 text-center">
        <CheckCircle className="mx-auto h-14 w-14 text-accent" />
        <h3 className="mt-4 text-xl font-semibold text-secondary">You&apos;re on the list!</h3>
        <p className="mt-2 text-muted">
          Our career advisor will contact you within 24 hours.
        </p>
        <Button className="mt-6" onClick={() => setStatus("idle")}>
          Submit Another
        </Button>
      </GlassCard>
    );
  }

  return (
    <GlassCard>
      {!compact && (
        <h3 className="mb-6 text-xl font-bold text-secondary">Get Free Career Guidance</h3>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className={compact ? "" : "grid gap-4 sm:grid-cols-2"}>
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-medium text-secondary">
              Full Name *
            </label>
            <input
              id="name"
              name="name"
              required
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor="phone" className="mb-1 block text-sm font-medium text-secondary">
              Phone *
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              placeholder="+91 98765 43210"
            />
          </div>
        </div>
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-secondary">
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            placeholder="you@email.com"
          />
        </div>
        <div>
          <label htmlFor="goal" className="mb-1 block text-sm font-medium text-secondary">
            Career Goal
          </label>
          <select
            id="goal"
            name="goal"
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          >
            <option value="">Select your goal</option>
            <option value="fresher">First job / Fresher</option>
            <option value="switch">Career switch</option>
            <option value="growth">Promotion / Growth</option>
            <option value="interview">Interview prep</option>
            <option value="placement">Placement help</option>
          </select>
        </div>
        {!compact && (
          <div>
            <label htmlFor="message" className="mb-1 block text-sm font-medium text-secondary">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={3}
              className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              placeholder="Tell us about your background..."
            />
          </div>
        )}
        <Button type="submit" variant="accent" disabled={status === "loading"} className="w-full sm:w-auto">
          {status === "loading" ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              Book Free Consultation
              <Send className="h-5 w-5" />
            </>
          )}
        </Button>
      </form>
    </GlassCard>
  );
}
