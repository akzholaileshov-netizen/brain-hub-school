"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import {
  useMemo,
  useRef,
  type CSSProperties,
  type PointerEvent,
} from "react";
import { useI18n } from "@/components/i18n-provider";
import { getTracks } from "@/lib/i18n/localize";

/**
 * Hero photo — Wikimedia Commons (reusable):
 * File:Discussing_Wikipedia_in_a_Library.jpg
 * https://commons.wikimedia.org/wiki/File:Discussing_Wikipedia_in_a_Library.jpg
 * License: CC BY-SA 4.0
 * Local optimized copy: /public/media/hero-study-v2.webp
 */
const HERO_STUDY_PHOTO = "/media/hero-study-v2.webp";

/** Hero art: real study photo with a floating caption card. */
export function HeroVisual() {
  const { t } = useI18n();
  return (
    <div className="mx-auto w-full max-w-md lg:mx-0 lg:max-w-lg lg:justify-self-end">
      {/* —— Real study photograph —— */}
      <figure className="relative pb-8 pl-3 pr-3 pt-3 sm:pl-6">
        <span
          className="bh-hero-blob -right-6 -top-6 h-56 w-56 sm:h-72 sm:w-72"
          aria-hidden
        />
        <span
          className="bh-hero-blob -bottom-2 -left-2 h-24 w-24 opacity-80"
          aria-hidden
        />
        <div className="bh-hero-frame relative overflow-hidden rounded-[1.75rem] border-4">
          <div className="relative aspect-[4/3] w-full">
            <Image
              src={HERO_STUDY_PHOTO}
              alt={t("anim.heroVisualAlt")}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 512px"
              className="object-cover object-[center_20%]"
            />
          </div>
        </div>
        <figcaption className="bh-float-card absolute bottom-0 left-0 flex max-w-[17rem] items-center gap-3 px-4 py-3 sm:left-0">
          <span
            className="flex shrink-0 items-center gap-0.5 text-[var(--success)]"
            aria-hidden
          >
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-current" />
            ))}
          </span>
          <span className="text-xs font-semibold leading-snug text-[var(--foreground)] sm:text-sm">
            {t("anim.heroVisualCaption")}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}

/** Self-animating CSS 3D cube with the preparation tracks on its faces. */
export function HeroTrackCube({ className = "" }: { className?: string }) {
  const { locale, t } = useI18n();
  const tracks = useMemo(() => getTracks(locale), [locale]);
  const sceneRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const last = useRef({ x: 0, y: 0 });

  const faces = useMemo(() => {
    const names = tracks.map((tr) => tr.name);
    // Six cube faces — cycle tracks if fewer than 6.
    return Array.from({ length: 6 }, (_, i) => names[i % names.length] ?? "");
  }, [tracks]);

  function setTilt(rx: number, ry: number) {
    const el = sceneRef.current;
    if (!el) return;
    el.style.setProperty("--cube-rx", `${rx.toFixed(2)}deg`);
    el.style.setProperty("--cube-ry", `${ry.toFixed(2)}deg`);
  }

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    dragging.current = true;
    sceneRef.current?.classList.add("is-dragging");
    last.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const el = sceneRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (dragging.current) {
      const dx = e.clientX - last.current.x;
      const dy = e.clientY - last.current.y;
      last.current = { x: e.clientX, y: e.clientY };
      const curX = Number.parseFloat(el.style.getPropertyValue("--cube-rx") || "-18");
      const curY = Number.parseFloat(el.style.getPropertyValue("--cube-ry") || "28");
      setTilt(
        Math.max(-35, Math.min(35, curX - dy * 0.35)),
        curY + dx * 0.4,
      );
      return;
    }

    // Desktop hover tilt (bonus)
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt(-18 - py * 12, 28 + px * 18);
  }

  function onPointerUp(e: PointerEvent<HTMLDivElement>) {
    dragging.current = false;
    sceneRef.current?.classList.remove("is-dragging");
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
  }

  function onPointerLeave() {
    if (dragging.current) return;
    setTilt(-18, 28);
  }

  return (
    <div className={className}>
      {/* —— 3D track cube (auto-rotates; visible without interaction) —— */}
      <div
        ref={sceneRef}
        className="bh-cube-scene bh-card relative mx-auto touch-none select-none bg-[var(--muted)]"
        style={
          {
            "--cube-rx": "-18deg",
            "--cube-ry": "28deg",
          } as CSSProperties
        }
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={onPointerLeave}
        role="img"
        aria-label={t("anim.heroCubeAlt")}
      >
        <div className="bh-cube-stage" aria-hidden>
          <div className="bh-cube">
            {faces.map((name, i) => (
              <div key={i} className={`bh-cube-face bh-cube-face-${i}`}>
                <span className="bh-cube-face-label">{name}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="bh-cube-caption">{t("anim.heroCubeCaption")}</p>
      </div>
    </div>
  );
}
