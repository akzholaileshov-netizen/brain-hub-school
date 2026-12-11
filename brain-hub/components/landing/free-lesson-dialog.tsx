"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { useI18n } from "@/components/i18n-provider";
import { FREE_INTRO_LESSON, lookupLessonVideo } from "@/lib/lesson-videos";

type FreeLessonDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onRegister: () => void;
};

export function FreeLessonDialog({
  open,
  onOpenChange,
  onRegister,
}: FreeLessonDialogProps) {
  const { t } = useI18n();
  const video = lookupLessonVideo(
    FREE_INTRO_LESSON.subjectSlug,
    FREE_INTRO_LESSON.title,
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] max-w-3xl gap-0 overflow-y-auto p-0">
        <div className="px-5 pb-4 pt-5 pr-12 sm:px-6">
          <DialogTitle className="text-lg font-bold sm:text-xl">
            {t("freeLesson.title")}
          </DialogTitle>
          <DialogDescription className="mt-1 text-sm text-[var(--muted-foreground)]">
            {t("freeLesson.subtitle")}
          </DialogDescription>
        </div>
        <div className="aspect-video w-full bg-black">
          {open && video.videoUrl ? (
            <iframe
              src={`${video.videoUrl}?rel=0`}
              title={video.sourceTitle ?? t("freeLesson.title")}
              className="h-full w-full"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : (
            <p className="flex h-full items-center justify-center px-6 text-center text-sm text-white/80">
              {t("freeLesson.unavailable")}
            </p>
          )}
        </div>
        <div className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          {video.sourceTitle ? (
            <p className="text-xs text-[var(--muted-foreground)]">
              {t("freeLesson.source", {
                title: video.sourceTitle,
                channel: video.channel ?? "YouTube",
              })}
            </p>
          ) : null}
          <Button
            type="button"
            size="sm"
            className="shrink-0"
            onClick={() => {
              onOpenChange(false);
              onRegister();
            }}
          >
            {t("freeLesson.cta")}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
