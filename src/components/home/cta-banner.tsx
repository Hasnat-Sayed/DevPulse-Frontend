"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/common/reveal";
import { useAuth } from "@/context/auth-context";

export function CtaBanner() {
  const { user } = useAuth();

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-lg border border-border bg-[radial-gradient(ellipse_at_top,oklch(0.36_0.004_90),var(--card)_70%)] p-8 text-center sm:p-12 md:p-16">
            <div
              aria-hidden="true"
              className="bg-dots pointer-events-none absolute inset-0 -z-10"
            />

            <div className="mx-auto max-w-2xl space-y-6">
              <p className="label-mono">Ready to streamline development?</p>

              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl">
                Start tracking issues with precision today
              </h2>

              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                Join engineering teams shipping high quality software with
                structured issue workflows and clear accountability.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <Button
                  size="lg"
                  className="group px-6 font-medium"
                  nativeButton={false}
                  render={<Link href={user ? "/items/add" : "/register"} />}
                >
                  {user ? "Report an Issue" : "Get Started Now"}
                  <ArrowRight className="ml-1 size-4 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="px-6 font-medium"
                  nativeButton={false}
                  render={<Link href="/items" />}
                >
                  {user ? "Browse All Issues" : "Explore Issues"}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}