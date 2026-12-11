"use client";

import { ArrowLeft } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useI18n } from "@/components/i18n-provider";

/** Sensible parent when the browser has no in-app history to unwind. */
function fallbackForPath(pathname: string): string {
  if (pathname === "/dashboard" || pathname === "/dashboard/") return "/";
  return "/dashboard";
}

/**
 * Red back control for dashboard / subject / IELTS pages.
 * Prefers history.back(); falls back to a parent route when there is no history.
 */
export function BackButton() {
  const router = useRouter();
  const pathname = usePathname() || "/dashboard";
  const { t } = useI18n();
  const fallback = fallbackForPath(pathname);

  function handleBack() {
    let sameOriginReferrer = false;
    try {
      sameOriginReferrer = Boolean(
        document.referrer &&
          new URL(document.referrer).origin === window.location.origin,
      );
    } catch {
      sameOriginReferrer = false;
    }

    if (sameOriginReferrer && window.history.length > 1) {
      router.back();
      return;
    }
    router.push(fallback);
  }

  return (
    <button
      type="button"
      onClick={handleBack}
      className="inline-flex h-12 min-w-[7.5rem] items-center justify-center gap-2 rounded-xl bg-[var(--destructive)] shadow-[0_10px_24px_-12px_rgb(220_38_38/0.6)] px-5 text-base font-semibold text-[var(--destructive-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--destructive)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] active:opacity-80"
      aria-label={t("nav.back")}
    >
      <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden />
      {t("nav.back")}
    </button>
  );
}
