'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Card } from '@/components/ui';
import OptimizedImage from '@/components/ui/OptimizedImage';

export interface GalleryImageSlide {
  id: string;
  imageUrl?: string | null;
  layout?: 'dashboard' | 'mobile' | 'analytics';
  title: string;
  caption?: string;
}

export interface ProjectGalleryProps {
  slides: GalleryImageSlide[];
  prevLabel: string;
  nextLabel: string;
}

function MockupCanvas({
  layout = 'dashboard',
}: {
  layout?: 'dashboard' | 'mobile' | 'analytics';
}) {
  if (layout === 'mobile') {
    return (
      <div className="mx-auto flex h-full w-48 flex-col rounded-card border border-border bg-surface p-3.5 shadow-card">
        <div className="mx-auto h-1.5 w-10 rounded-full bg-border" />
        <div className="mt-4 h-6 w-24 rounded-control bg-primary/15" />
        <div className="mt-3 space-y-2">
          <div className="h-10 rounded-control border border-border bg-background" />
          <div className="h-10 rounded-control border border-border bg-background" />
          <div className="h-10 rounded-control border border-accent/35 bg-accent/10" />
        </div>
        <div className="mt-auto h-9 rounded-control bg-primary" />
      </div>
    );
  }

  if (layout === 'analytics') {
    return (
      <div className="flex h-full flex-col rounded-control border border-border bg-surface p-4 shadow-soft">
        <div className="flex items-center justify-between">
          <div className="h-4 w-32 rounded bg-border" />
          <div className="h-5 w-16 rounded-badge bg-accent/15" />
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3">
          <div className="h-14 rounded-control border border-border bg-background p-2.5">
            <div className="h-2.5 w-10 rounded bg-muted/40" />
            <div className="mt-2 h-4 w-14 rounded bg-primary/40" />
          </div>
          <div className="h-14 rounded-control border border-border bg-background p-2.5">
            <div className="h-2.5 w-10 rounded bg-muted/40" />
            <div className="mt-2 h-4 w-14 rounded bg-accent/45" />
          </div>
          <div className="h-14 rounded-control border border-border bg-background p-2.5">
            <div className="h-2.5 w-10 rounded bg-muted/40" />
            <div className="mt-2 h-4 w-14 rounded bg-primary/30" />
          </div>
        </div>
        <div className="mt-4 flex flex-1 items-end gap-2.5 rounded-control border border-border bg-background p-3">
          <div className="h-2/5 flex-1 rounded-t bg-primary/35" />
          <div className="h-3/5 flex-1 rounded-t bg-primary/50" />
          <div className="h-4/5 flex-1 rounded-t bg-primary/70" />
          <div className="h-full flex-1 rounded-t bg-accent/75" />
          <div className="h-3/4 flex-1 rounded-t bg-primary/60" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full gap-3 rounded-control border border-border bg-surface p-4 shadow-soft">
      <div className="hidden w-28 shrink-0 space-y-2 rounded-control border border-border bg-background p-2.5 sm:block">
        <div className="h-4 w-16 rounded bg-primary/30" />
        <div className="mt-3 h-3 w-full rounded bg-border" />
        <div className="h-3 w-4/5 rounded bg-border" />
        <div className="h-3 w-full rounded bg-border" />
      </div>
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex items-center justify-between rounded-control border border-border bg-background px-3 py-2">
          <div className="h-3 w-28 rounded bg-border" />
          <div className="h-6 w-16 rounded-control bg-primary" />
        </div>
        <div className="grid flex-1 grid-cols-2 gap-3">
          <div className="rounded-control border border-border bg-background p-3">
            <div className="h-3 w-16 rounded bg-accent/40" />
            <div className="mt-2 h-3 w-full rounded bg-border" />
            <div className="mt-1.5 h-3 w-3/4 rounded bg-border" />
          </div>
          <div className="rounded-control border border-border bg-background p-3">
            <div className="h-3 w-16 rounded bg-primary/40" />
            <div className="mt-2 h-3 w-full rounded bg-border" />
            <div className="mt-1.5 h-3 w-2/3 rounded bg-border" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectGallery({
  slides,
  prevLabel,
  nextLabel,
}: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = slides[activeIndex] ?? slides[0];

  if (!activeSlide) return null;

  function goPrev() {
    setActiveIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }

  function goNext() {
    setActiveIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }

  return (
    <div className="space-y-4">
      <Card padding="md" className="overflow-hidden">
        {activeSlide.imageUrl ? (
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-control border border-border bg-background">
            <OptimizedImage
              src={activeSlide.imageUrl}
              alt={activeSlide.title}
              fill
              sizes="(max-width: 1024px) 100vw, 1100px"
            />
          </div>
        ) : (
          <div className="hero-surface aspect-[16/9] w-full rounded-control border border-border p-4 sm:p-8">
            <MockupCanvas layout={activeSlide.layout} />
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-start">
          <div>
            <h3 className="font-heading text-base font-semibold text-foreground">
              {activeSlide.title}
            </h3>
            {activeSlide.caption && (
              <p className="mt-1 text-sm text-muted">{activeSlide.caption}</p>
            )}
          </div>

          {slides.length > 1 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label={prevLabel}
                className="motion-interactive inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-control border border-border bg-background text-foreground hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <ChevronLeft
                  className="h-4 w-4 rtl:rotate-180"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </button>

              <span className="font-numeric px-2 text-xs text-muted">
                {activeIndex + 1} / {slides.length}
              </span>

              <button
                type="button"
                onClick={goNext}
                aria-label={nextLabel}
                className="motion-interactive inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-control border border-border bg-background text-foreground hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <ChevronRight
                  className="h-4 w-4 rtl:rotate-180"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </button>
            </div>
          )}
        </div>
      </Card>

      {slides.length > 1 && (
        <div className="grid gap-3 sm:grid-cols-3">
          {slides.map((slide, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-pressed={isSelected}
                className={`motion-interactive cursor-pointer rounded-control border p-3.5 text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  isSelected
                    ? 'border-primary bg-primary/10 text-foreground shadow-soft'
                    : 'border-border bg-surface text-muted hover:border-primary/40 hover:text-foreground'
                }`}
              >
                <span className="font-numeric text-xs font-semibold text-primary">
                  0{index + 1}
                </span>
                <p className="mt-1 text-sm font-medium">{slide.title}</p>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}