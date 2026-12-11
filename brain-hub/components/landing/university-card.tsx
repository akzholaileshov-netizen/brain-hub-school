"use client";

import Image from "next/image";
import { ArrowRight, BarChart3, MapPin } from "lucide-react";
import { useI18n } from "@/components/i18n-provider";
import type { Locale } from "@/lib/i18n/types";
import {
  universityDisplayName,
  universityNotes,
  universityPlace,
} from "@/lib/i18n/localize";
import {
  buildProgramLabels,
  buildRelatedMajorLabels,
} from "@/lib/university-detail";
import {
  formatThresholdScore,
  type University,
  type UniversityMatch,
} from "@/lib/universities";

type Translate = (key: string, vars?: Record<string, string | number>) => string;

export function requirementPills(
  uni: University,
  locale: Locale,
  t: Translate,
): string[] {
  const threshold =
    formatThresholdScore(uni, locale) ?? t("uni.thresholdNone");
  return [
    `${t("uni.threshold")}: ${threshold}`,
    `${t("uni.minGpa")}: ${uni.minGpa.toFixed(2)}+`,
    uni.ieltsRequired
      ? `IELTS ${uni.minIelts.toFixed(1)}+`
      : t("uni.ieltsOptional"),
  ];
}

export function UniversityCard({
  item,
  rank,
  regionLabel,
  onOpen,
  onOpenCharts,
}: {
  item: UniversityMatch;
  rank: number;
  regionLabel: string;
  onOpen: () => void;
  onOpenCharts: () => void;
}) {
  const { locale, t } = useI18n();
  const uni = item.university;
  const name = universityDisplayName(locale, uni);
  const { city, country } = universityPlace(locale, uni);
  const tracks = buildProgramLabels(locale, uni);
  const majors = buildRelatedMajorLabels(locale, uni);

  return (
    <article className="bh-card bh-card-hover flex h-full flex-col overflow-hidden">
      <button
        type="button"
        onClick={onOpen}
        className="group relative block aspect-[16/9] w-full overflow-hidden bg-[var(--muted)] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--ring)]"
        aria-label={`${name} — ${t("uni.openDetail")}`}
      >
        <Image
          src={uni.photoUrl}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />
        <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-[#0f172a] shadow-sm">
          {t("uni.match")} · {item.matchPercent}%
        </span>
        <span className="absolute bottom-2.5 left-3 right-3 truncate text-xs font-semibold text-white">
          #{rank} · {regionLabel}
        </span>
      </button>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h5 className="font-display text-lg font-semibold leading-snug text-[var(--foreground)]">
          {name}
        </h5>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-[var(--muted-foreground)]">
          <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
          {city}, {country}
        </p>

        <ul
          className="mt-3 flex flex-wrap gap-1.5"
          aria-label={t("uni.requirements")}
        >
          {requirementPills(uni, locale, t).map((label) => (
            <li
              key={label}
              className="rounded-md bg-[var(--chip-4)] px-2 py-1 text-[11px] font-medium leading-tight text-[var(--chip-4-fg)]"
            >
              {label}
            </li>
          ))}
        </ul>

        <p className="mt-3 text-sm leading-relaxed text-[var(--foreground-soft)]">
          {universityNotes(locale, uni)}
        </p>

        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={t("uni.programs")}>
          {tracks.map((tr) => (
            <li
              key={tr.id}
              className="rounded-md bg-[var(--chip-6)] px-2 py-1 text-[11px] font-medium text-[var(--chip-6-fg)]"
            >
              {tr.label}
            </li>
          ))}
        </ul>

        <div className="mt-4 border-t border-[var(--border)] pt-3">
          <p className="text-[11px] font-medium text-[var(--muted-foreground)]">
            {t("uni.majorsByTrack")}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[var(--foreground)]">
            {majors.map((m) => m.label).join(" · ")}
          </p>
        </div>

        <div className="mt-3 space-y-1 border-t border-[var(--border)] pt-3 text-[11px] text-[var(--muted-foreground)]">
          <p>{item.whyKk}</p>
          <p>
            {t("uni.trackCount", { n: tracks.length })} ·{" "}
            {t("uni.professionCount", { n: majors.length })}
          </p>
        </div>

        <div className="min-h-3 flex-1" aria-hidden />
        <div className="flex items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--primary)] hover:underline"
          >
            {t("uni.openDetail")}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </button>
          <button
            type="button"
            onClick={onOpenCharts}
            className="inline-flex items-center gap-1 text-xs text-[var(--muted-foreground)] underline underline-offset-2 hover:text-[var(--foreground)]"
          >
            <BarChart3 className="h-3.5 w-3.5" aria-hidden />
            {t("uni.chartsLink")}
          </button>
        </div>
      </div>
    </article>
  );
}
