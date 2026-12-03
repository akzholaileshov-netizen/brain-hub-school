"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/components/i18n-provider";
import { BrainHubMark } from "@/components/brand/brain-hub-mark";

declare global {
  interface Window {
    /** Set by the root layout boot script when HTML is parsed. */
    __BH_PRELOADER_T?: number;
  }
}

/** Must match `.bh-preloader` CSS boot duration. */
const BOOT_MS = 1150;
const BOOT_MS_REDUCED = 280;

function bootBudgetMs() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? BOOT_MS_REDUCED
    : BOOT_MS;
}

/** True when the CSS boot window already elapsed (late hydration / slow JS). */
function shouldHideImmediately() {
  if (typeof window === "undefined") return false;
  const started = window.__BH_PRELOADER_T;
  if (!started) return false;
  return Date.now() - started >= bootBudgetMs();
}

/**
 * Full-screen boot overlay. Dismissal is CSS-first so a slow JS download
 * cannot leave the page blocked behind aria-busy forever.
 */
export function PagePreloader() {
  const { t } = useI18n();
  const [hide, setHide] = useState(shouldHideImmediately);

  useEffect(() => {
    if (hide) return;
    const started = window.__BH_PRELOADER_T ?? Date.now();
    const remaining = Math.max(0, bootBudgetMs() - (Date.now() - started));
    const id = window.setTimeout(() => setHide(true), remaining);
    return () => window.clearTimeout(id);
  }, [hide]);

  if (hide) return null;

  return (
    <div
      className="bh-preloader fixed inset-0 z-[80] flex flex-col items-center justify-center gap-4 bg-[var(--background)]"
      aria-busy="true"
      aria-live="polite"
    >
      <BrainHubMark className="h-12 w-12 motion-safe:animate-float" />
      <p className="font-display text-sm font-semibold tracking-wide text-[var(--foreground)]">
        Brain Hub
      </p>
      <div className="bh-spinner" aria-hidden />
      <span className="sr-only">{t("anim.loading")}</span>
    </div>
  );
}
