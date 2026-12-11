"use client";

import { ArrowRight, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/components/i18n-provider";
import { HeroTrackCube, HeroVisual } from "@/components/landing/hero-visual";
import { getTracks } from "@/lib/i18n/localize";

type HeroProps = {
  onRegister: () => void;
  onOpenQuiz: () => void;
};

export function Hero({ onRegister, onOpenQuiz }: HeroProps) {
  const { locale, t } = useI18n();
  const stats = [
    { value: "2 400+", label: t("stats.grads") },
    { value: "68%", label: t("stats.grants") },
    { value: "7.6", label: t("stats.ielts") },
    { value: String(getTracks(locale).length), label: t("hero.statTracks") },
  ];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--background)]"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-4 pb-14 pt-12 sm:gap-14 sm:px-6 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8 lg:pb-14 lg:pt-16">
        <div className="max-w-2xl">
          <p className="bh-eyebrow">
            <span className="bh-eyebrow-icon" aria-hidden>
              <GraduationCap className="h-3.5 w-3.5" />
            </span>
            {t("hero.eyebrow")}
          </p>
          <h1
            className="mt-6 max-w-xl font-display text-[2.25rem] leading-[1.08] tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-[3.5rem]"
            aria-label={t("hero.title")}
          >
            <span className="bh-accent-text">{t("hero.titleAccent1")}</span>
            {t("hero.titleMiddle")}
            <span className="bh-accent-text">{t("hero.titleAccent2")}</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-[var(--foreground-soft)] sm:text-lg">
            {t("hero.subtitle")}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button size="lg" type="button" onClick={onOpenQuiz}>
              {t("hero.ctaQuiz")}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
            <Button
              size="lg"
              variant="outline"
              type="button"
              onClick={onRegister}
            >
              {t("hero.ctaConsult")}
            </Button>
          </div>
        </div>
        <div>
          <HeroVisual />
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-4 px-4 pb-14 sm:px-6 lg:grid-cols-[1fr_20rem] lg:px-8 lg:pb-20">
        <dl
          aria-label={t("hero.statsLabel")}
          className="grid grid-cols-2 gap-4"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bh-card bh-card-hover flex flex-col justify-center px-5 py-6 sm:px-7 sm:py-8"
            >
              <dt className="order-2 mt-1.5 text-xs font-medium text-[var(--muted-foreground)] sm:text-sm">
                {stat.label}
              </dt>
              <dd className="bh-stat-value order-1 text-3xl sm:text-4xl lg:text-5xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
        <HeroTrackCube className="[&>.bh-cube-scene]:h-full" />
      </div>
    </section>
  );
}
