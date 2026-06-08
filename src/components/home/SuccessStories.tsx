"use client";

import { ArrowRight } from "lucide-react";
import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SUCCESS_STORIES } from "@/lib/constants";

export function SuccessStories() {
  return (
    <AnimatedSection className="gradient-mesh py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Success Stories"
          title="Real Careers, Real Results"
          description="See how our mentees transformed their careers with structured guidance and placement support."
        />

        <div className="grid gap-8 md:grid-cols-3">
          {SUCCESS_STORIES.map((story) => (
            <AnimatedItem key={story.name}>
              <GlassCard className="h-full flex flex-col">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-lg font-bold text-white">
                    {story.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <h3 className="font-semibold text-secondary">{story.name}</h3>
                    <p className="text-sm font-medium text-accent">{story.role}</p>
                  </div>
                </div>

                <div className="mt-6 flex gap-2 text-xs">
                  <span className="rounded-lg bg-red-50 px-2 py-1 text-red-700">
                    Before: {story.before}
                  </span>
                </div>
                <div className="mt-2 flex gap-2 text-xs">
                  <span className="rounded-lg bg-green-50 px-2 py-1 text-green-700">
                    After: {story.after}
                  </span>
                </div>

                <p className="mt-4 flex-1 text-sm italic text-muted leading-relaxed">
                  &ldquo;{story.quote}&rdquo;
                </p>

                <div className="mt-4 flex items-center gap-1 text-sm font-medium text-primary">
                  <ArrowRight className="h-4 w-4" />
                  Career transformed
                </div>
              </GlassCard>
            </AnimatedItem>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
