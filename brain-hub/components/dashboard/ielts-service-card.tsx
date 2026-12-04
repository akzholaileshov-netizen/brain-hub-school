"use client";

import { Button } from "@/components/ui/button";

type Props = {
  enrolled: boolean;
  prominent: boolean;
};

/** Compact teaser kept for optional reuse; main UX is /dashboard/ielts */
export function IeltsServiceCard({ enrolled, prominent }: Props) {
  return (
    <section
      className={`rounded-lg border bg-[var(--background)] p-6 ${
        prominent ? "border-[var(--primary)]" : "border-[var(--border)]"
      }`}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
        VIP IELTS
      </p>
      <h2 className="mt-2 font-display text-xl font-semibold text-[var(--foreground)]">
        Ағылшын тілі сервисі
      </h2>
      <p className="mt-2 text-sm text-[var(--foreground-soft)]">
        Күйі: {enrolled || prominent ? "Белсенді" : "Өшірулі"}
      </p>
      <Button asChild className="mt-4">
        <a href="/dashboard/ielts">Сервиске өту</a>
      </Button>
    </section>
  );
}
