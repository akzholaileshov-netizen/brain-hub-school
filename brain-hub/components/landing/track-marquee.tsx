"use client";

import { useI18n } from "@/components/i18n-provider";
import { getTracks } from "@/lib/i18n/localize";

/** Animated interactive banner of preparation tracks. */
export function TrackMarquee() {
  const { locale, t } = useI18n();
  const tracks = getTracks(locale);
  const items = [...tracks, ...tracks];

  return (
    <section
      aria-label={t("anim.marqueeLabel")}
      className="bh-marquee border-y border-[var(--border)] bg-[var(--background)] py-4"
    >
      <div className="overflow-hidden">
        <div className="bh-marquee-track gap-2 px-3">
          {items.map((track, i) => (
            <span
              key={`${track.id}-${i}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--background)] px-3 py-1.5 text-sm text-[var(--foreground-soft)]"
            >
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--primary)]"
                aria-hidden
              />
              {track.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
