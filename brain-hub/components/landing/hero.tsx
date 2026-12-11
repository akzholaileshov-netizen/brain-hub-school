"use client";

import { ArrowRight, Play, Sparkles, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/components/i18n-provider";
import { AvatarFace, HeroVisual } from "@/components/landing/hero-visual";

type HeroProps = {
  onOpenQuiz: () => void;
  onOpenFreeLesson: () => void;
};

const PROOF_FACES = [
  { tone: "#f2c9a0", hair: "#4a3426", shirt: "#7cc9b4" },
  { tone: "#e8b48c", hair: "#1f1a17", shirt: "#b7a8e8" },
  { tone: "#f5d3b5", hair: "#8a5a35", shirt: "#f2c54b" },
];

export function Hero({ onOpenQuiz, onOpenFreeLesson }: HeroProps) {
  const { t } = useI18n();

  return (
    <section id="top" className="bh-hero-bg relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-[1.08fr_1fr] lg:gap-8 lg:px-8 lg:pb-20 lg:pt-16">
        <div className="max-w-xl">
          <p className="bh-eyebrow">
            <span className="bh-eyebrow-icon" aria-hidden>
              <Sparkles className="h-3.5 w-3.5" />
            </span>
            {t("hero.eyebrow")}
          </p>
          <h1
            className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.04] tracking-[-0.045em] text-[var(--foreground)] sm:text-6xl lg:text-[clamp(3.4rem,4.4vw,4rem)]"
            aria-label={t("hero.title")}
          >
            <span className="block">{t("hero.titleLine1")}</span>
            <span className="bh-accent-text block">{t("hero.titleLine2")}</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-[var(--muted-foreground)] sm:text-lg">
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
              onClick={onOpenFreeLesson}
            >
              {t("hero.ctaFreeLesson")}
              <Play className="h-4 w-4" aria-hidden />
            </Button>
          </div>
          <div className="mt-9 flex items-center gap-3">
            <div className="flex -space-x-2.5" aria-hidden>
              {PROOF_FACES.map((face, i) => (
                <AvatarFace
                  key={i}
                  tone={face.tone}
                  hair={face.hair}
                  shirt={face.shirt}
                  className="h-9 w-9 rounded-full ring-2 ring-[var(--background)]"
                />
              ))}
            </div>
            <p className="flex items-center gap-1.5 text-sm text-[var(--muted-foreground)]">
              <Star className="h-4 w-4 fill-[#f5b400] text-[#f5b400]" aria-hidden />
              <span className="font-semibold text-[var(--foreground)]">7.6</span>
              {t("hero.proof", { grads: "2 400+" })}
            </p>
          </div>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}
