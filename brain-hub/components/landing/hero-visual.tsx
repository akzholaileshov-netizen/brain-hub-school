"use client";

import { CheckCircle2 } from "lucide-react";
import { useI18n } from "@/components/i18n-provider";

/**
 * Hero illustration: soft mint waves, glass tiles with drawn 3D-style icons
 * and two floating info cards. Everything is inline SVG/CSS (no stock art).
 */
export function HeroVisual() {
  const { t } = useI18n();
  return (
    <div className="relative mx-auto aspect-[1/0.92] w-full max-w-[560px] select-none">
      <HeroWaves className="bh-wave-fade absolute -inset-x-[8%] -inset-y-[6%] h-[112%] w-[116%]" />

      <span className="bh-sphere bh-sphere-teal left-[52%] top-[2%] h-[7%] w-[7%]" aria-hidden />
      <span className="bh-sphere bh-sphere-gold right-[0%] top-[34%] h-[6%] w-[6%]" aria-hidden />
      <span className="bh-sphere bh-sphere-teal bottom-[30%] left-[44%] h-[3.5%] w-[3.5%]" aria-hidden />
      <Sparkle className="left-[6%] top-[40%] h-[7%] w-[7%] text-[var(--frame-accent)]" />
      <Sparkle className="right-[38%] bottom-[2%] h-[6%] w-[6%] text-[var(--frame-accent)]" />
      <Sparkle className="left-[30%] top-[6%] h-[4%] w-[4%] text-[#e0b84a]" />

      <div className="bh-glass-tile bh-float absolute left-[22%] top-[5%] w-[35%]" style={{ animationDelay: "0s" }}>
        <CapIcon />
      </div>
      <div className="bh-glass-tile bh-float absolute right-[3%] top-[13%] w-[32%]" style={{ animationDelay: "-2s" }}>
        <BookIcon />
      </div>
      <div className="bh-glass-tile bh-float absolute bottom-[8%] right-[3%] w-[34%]" style={{ animationDelay: "-4s" }}>
        <LaptopIcon />
      </div>

      <div className="bh-info-card absolute left-[4%] top-[47%] w-[44%] px-[3.5%] py-[3%]">
        <p className="text-[clamp(0.7rem,2.6vw,0.9rem)] font-semibold text-[var(--foreground)]">
          {t("hero.cardLessonTitle")}
        </p>
        <p className="mt-1 flex items-center gap-1.5 text-[clamp(0.62rem,2.2vw,0.78rem)] text-[var(--muted-foreground)]">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]" aria-hidden />
          {t("hero.cardLessonMeta")}
        </p>
      </div>

      <div className="bh-info-card absolute bottom-[3%] left-[14%] w-[48%] px-[3.5%] py-[3%]">
        <div className="flex items-center gap-[5%]">
          <AvatarFace className="h-[clamp(1.6rem,6vw,2.4rem)] w-[clamp(1.6rem,6vw,2.4rem)] shrink-0" tone="#f2c9a0" hair="#4a3426" />
          <div className="min-w-0 flex-1">
            <p className="flex justify-between gap-2 text-[clamp(0.64rem,2.3vw,0.82rem)] font-semibold text-[var(--foreground)]">
              <span className="truncate">{t("hero.cardProgressTitle")}</span>
              <span>10/10</span>
            </p>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--muted)]">
              <div className="h-full w-full rounded-full bg-[var(--primary)]" />
            </div>
          </div>
        </div>
        <p className="mt-[5%] flex items-center gap-1.5 text-[clamp(0.6rem,2.1vw,0.76rem)] text-[var(--muted-foreground)]">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[var(--primary)]" aria-hidden />
          {t("hero.cardProgressDone")}
        </p>
      </div>
    </div>
  );
}

function HeroWaves({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 560 515" className={className} aria-hidden preserveAspectRatio="none">
      <defs>
        <linearGradient id="bh-wave-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--frame-accent)" stopOpacity="0.7" />
          <stop offset="1" stopColor="#bfe3f2" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id="bh-wave-b" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cfeee2" stopOpacity="0.95" />
          <stop offset="1" stopColor="var(--frame-accent)" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <path d="M560 70 C 470 40, 380 120, 400 220 C 420 320, 330 360, 240 420 C 180 460, 160 500, 150 515 L 560 515 Z" fill="url(#bh-wave-a)" />
      <path d="M560 210 C 500 190, 450 250, 470 320 C 490 400, 420 450, 340 515 L 560 515 Z" fill="url(#bh-wave-b)" />
      <path d="M90 515 C 150 430, 260 400, 300 330 C 340 260, 300 190, 360 120" fill="none" stroke="var(--frame-accent)" strokeOpacity="0.5" strokeWidth="26" strokeLinecap="round" />
    </svg>
  );
}

function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`absolute ${className ?? ""}`} aria-hidden>
      <path d="M12 0 C 13 8, 16 11, 24 12 C 16 13, 13 16, 12 24 C 11 16, 8 13, 0 12 C 8 11, 11 8, 12 0 Z" fill="currentColor" />
    </svg>
  );
}

function CapIcon() {
  return (
    <svg viewBox="10 12 100 100" className="block w-full" aria-hidden>
      <defs>
        <linearGradient id="bh-cap-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a7e3cf" />
          <stop offset="1" stopColor="#4fb79c" />
        </linearGradient>
        <linearGradient id="bh-cap-base" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7cc9b4" />
          <stop offset="1" stopColor="#2f8f7b" />
        </linearGradient>
      </defs>
      <path d="M38 62 L38 80 C 38 90, 82 90, 82 80 L82 62 Z" fill="url(#bh-cap-base)" />
      <path d="M60 34 L104 54 L60 74 L16 54 Z" fill="url(#bh-cap-top)" />
      <path d="M60 74 L104 54 L104 57 L60 77 L16 57 L16 54 Z" fill="#3a9e86" />
      <path d="M60 54 L90 64 L90 86" fill="none" stroke="#e0b84a" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M86 86 h8 l-2 10 h-4 Z" fill="#e0b84a" />
      <path d="M26 24 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z" fill="#e0b84a" />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg viewBox="10 12 100 100" className="block w-full" aria-hidden>
      <path d="M14 44 L60 52 L106 44 L106 92 L60 100 L14 92 Z" fill="#2f8f7b" />
      <path d="M18 40 L58 48 L58 94 L18 86 Z" fill="#fbf7ee" />
      <path d="M62 48 L102 40 L102 86 L62 94 Z" fill="#fffdf8" />
      <path d="M24 52 L50 57 M24 60 L50 65 M24 68 L44 72" stroke="#9db8b1" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="26" y="74" width="16" height="8" rx="1.5" fill="#b7a8e8" opacity="0.8" />
      <path d="M68 56 L94 51 M68 64 L94 59 M68 72 L88 68" stroke="#9db8b1" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="70" y="22" width="20" height="18" rx="2" fill="#f6e39b" transform="rotate(-8 80 31)" />
      <path d="M72 88 L100 30 L106 33 L78 91 L71 95 Z" fill="#e0b84a" />
      <path d="M100 30 L106 33 L108 28 L103 25 Z" fill="#e88f8f" />
    </svg>
  );
}

function LaptopIcon() {
  return (
    <svg viewBox="10 12 100 100" className="block w-full" aria-hidden>
      <defs>
        <linearGradient id="bh-lap-base" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9dee6" />
          <stop offset="1" stopColor="#9aa3b2" />
        </linearGradient>
      </defs>
      <rect x="26" y="24" width="72" height="52" rx="5" fill="#5f6b80" />
      <rect x="30" y="28" width="64" height="44" rx="3" fill="#1f2a44" />
      <rect x="36" y="34" width="12" height="32" rx="1.5" fill="#2c3a5c" />
      <path d="M54 36 h26 M54 42 h18 M58 48 h22 M58 54 h14 M54 60 h24" stroke="#7fd3c0" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M54 42 h0 M74 42 h8" stroke="#b7a8e8" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M14 80 L26 76 L98 76 L110 80 L104 90 L20 90 Z" fill="url(#bh-lap-base)" />
      <rect x="52" y="80" width="20" height="3" rx="1.5" fill="#7d8697" />
      <rect x="10" y="38" width="12" height="12" rx="2" fill="#b7a8e8" opacity="0.75" transform="rotate(-14 16 44)" />
    </svg>
  );
}

export function AvatarFace({
  className,
  tone,
  hair,
  shirt = "#7cc9b4",
}: {
  className?: string;
  tone: string;
  hair: string;
  shirt?: string;
}) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <circle cx="20" cy="20" r="20" fill="#e6f4ee" />
      <path d="M8 40 C 8 30, 32 30, 32 40 Z" fill={shirt} />
      <circle cx="20" cy="18" r="9" fill={tone} />
      <path d="M11 17 C 11 8, 29 8, 29 17 C 26 13, 16 13, 11 17 Z" fill={hair} />
      <circle cx="16.5" cy="19" r="1.1" fill="#2b2b2b" />
      <circle cx="23.5" cy="19" r="1.1" fill="#2b2b2b" />
      <path d="M17 23 Q 20 25.5, 23 23" stroke="#a0533a" strokeWidth="1.2" fill="none" strokeLinecap="round" />
    </svg>
  );
}
