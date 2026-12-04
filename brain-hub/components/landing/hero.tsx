"use client";

import { Button } from "@/components/ui/button";
import { useI18n } from "@/components/i18n-provider";
import { HeroVisual } from "@/components/landing/hero-visual";
import { BrainHubMark } from "@/components/brand/brain-hub-mark";

type HeroProps = {
  onRegister: () => void;
  onOpenQuiz: () => void;
};

export function Hero({ onRegister, onOpenQuiz }: HeroProps) {
  const { t } = useI18n();
  return (
    <section
      id="top"
      className="border-b border-[var(--border)] bg-[var(--background)]"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-4 pb-20 pt-16 sm:gap-14 sm:px-6 sm:pb-24 sm:pt-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-8 lg:pt-24">
        <div className="max-w-2xl">
          <div className="mb-6 flex items-center gap-3">
            <BrainHubMark className="h-9 w-9" />
            <p className="font-display text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
              {t("hero.brand")}
            </p>
          </div>
          <h1 className="max-w-xl font-display text-3xl font-semibold leading-[1.12] tracking-tight text-[var(--foreground)] sm:text-4xl md:text-[2.75rem]">
            {t("hero.title")}
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--foreground-soft)] sm:text-lg">
            {t("hero.subtitle")}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button size="lg" type="button" onClick={onOpenQuiz}>
              {t("hero.ctaQuiz")}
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
    </section>
  );
}
