"use client";

import { useI18n } from "@/components/i18n-provider";
import { getTracks } from "@/lib/i18n/localize";

const CHIP_CLASS = [
  "bh-chip-1",
  "bh-chip-2",
  "bh-chip-3",
  "bh-chip-4",
  "bh-chip-5",
  "bh-chip-6",
] as const;

/** Animated interactive banner of preparation tracks. */
export function TrackMarquee() {
  const { locale, t } = useI18n();
  const tracks = getTracks(locale);
  const items = [...tracks, ...tracks];

  return (
    <section
      aria-label={t("anim.marqueeLabel")}
      className="bh-marquee bh-wash-blue border-y border-[var(--border)] py-5"
    >
      <div className="overflow-hidden">
        <div className="bh-marquee-track gap-2.5 px-3">
          {items.map((track, i) => {
            const chip = CHIP_CLASS[i % CHIP_CLASS.length];
            return (
              <span
                key={`${track.id}-${i}`}
                className={`inline-flex shrink-0 items-center gap-2 rounded-md border px-3.5 py-1.5 text-sm font-medium ${chip}`}
              >
                <span
                  className="h-2 w-2 rounded-full bg-current opacity-70"
                  aria-hidden
                />
                {track.name}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
