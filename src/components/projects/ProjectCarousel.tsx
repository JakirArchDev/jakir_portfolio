import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from '@/components/shared/ImageWithFallback';
import type { ProjectImage } from '@/content/projects';
import { ImageLightbox } from './ImageLightbox';

/** Matches the demo video frame in ProjectDetail */
const mediaFrameClass = 'w-full adsk-panel overflow-hidden';
const mediaViewportClass =
  'relative bg-[var(--adsk-panel-alt)] w-full flex items-center justify-center min-h-[200px] max-h-[560px]';

/** One-at-a-time screenshot carousel with dots, captions, and a lightbox. */
export function ProjectCarousel({ images }: { images: ProjectImage[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [expandedOpen, setExpandedOpen] = useState(false);
  const [expandedIndex, setExpandedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const openExpanded = useCallback((index: number) => {
    setExpandedIndex(index);
    setExpandedOpen(true);
  }, []);

  const expandedPrev = useCallback(() => {
    setExpandedIndex((i) => (i - 1 + images.length) % images.length);
  }, [images.length]);

  const expandedNext = useCallback(() => {
    setExpandedIndex((i) => (i + 1) % images.length);
  }, [images.length]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  const goToSlide = useCallback(
    (index: number) => {
      emblaApi?.scrollTo(index);
      setSelectedIndex(index);
    },
    [emblaApi],
  );

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  if (images.length === 0) return null;

  const currentImage = images[selectedIndex];
  const expandedImage = images[expandedIndex];

  return (
    <div className="w-full">
      <div className="relative">
        <div className={mediaFrameClass} ref={emblaRef}>
          <div className="flex">
            {images.map((image, index) => (
              <div key={image.src} className="min-w-0 shrink-0 grow-0 basis-full">
                <button
                  type="button"
                  onClick={() => openExpanded(index)}
                  className={`${mediaViewportClass} w-full cursor-zoom-in border-0 p-0`}
                  aria-label={`View enlarged: ${image.alt}`}
                >
                  <ImageWithFallback
                    src={image.src}
                    alt={image.alt}
                    className="max-w-full max-h-[560px] w-auto h-auto object-contain pointer-events-none"
                  />
                  {images.length > 1 && (
                    <span className="absolute top-2 right-2 z-10 px-2 py-0.5 text-[10px] font-medium rounded-[2px] bg-white/95 text-[var(--text-dark)] border border-[var(--border-color)]">
                      {index + 1} / {images.length}
                    </span>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={scrollPrev}
              className="absolute left-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[2px] border border-[var(--border-color)] bg-white/95 text-[var(--text-dark)] transition-colors hover:bg-white"
              aria-label="Previous screenshot"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              className="absolute right-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[2px] border border-[var(--border-color)] bg-white/95 text-[var(--text-dark)] transition-colors hover:bg-white"
              aria-label="Next screenshot"
            >
              <ChevronRight className="h-5 w-5" aria-hidden />
            </button>
          </>
        )}
      </div>

      {currentImage && (
        <p className="mt-3 px-1 text-[12px] leading-relaxed text-[var(--text-muted)]">
          {currentImage.caption}
        </p>
      )}

      {images.length > 1 && (
        <div className="flex justify-center gap-2 mt-4">
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              onClick={() => goToSlide(index)}
              className={`h-1.5 rounded-[1px] transition-all cursor-pointer ${
                index === selectedIndex
                  ? 'w-5 bg-[var(--primary-accent)]'
                  : 'w-2 bg-[var(--border-color)] hover:bg-[var(--text-muted)]'
              }`}
              aria-label={`Go to screenshot ${index + 1}`}
              aria-current={index === selectedIndex ? 'true' : undefined}
            />
          ))}
        </div>
      )}

      <ImageLightbox
        image={expandedImage ?? null}
        open={expandedOpen}
        onOpenChange={setExpandedOpen}
        onPrevious={images.length > 1 ? expandedPrev : undefined}
        onNext={images.length > 1 ? expandedNext : undefined}
        positionLabel={images.length > 1 ? `${expandedIndex + 1} / ${images.length}` : undefined}
      />
    </div>
  );
}
