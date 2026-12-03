import { useCallback, useMemo, useState } from 'react';
import { ImageWithFallback } from '@/components/shared/ImageWithFallback';
import type { ProjectImage } from '@/content/projects';
import { ImageLightbox } from './ImageLightbox';
import { ProjectCarousel } from './ProjectCarousel';

interface ProjectGalleryProps {
  images: ProjectImage[];
  /** When true, show images in a carousel (for projects with many screenshots) */
  carousel?: boolean;
  /** Optional before/after pair shown side-by-side below main images */
  comparePair?: [ProjectImage, ProjectImage];
  headingId?: string;
}

function ScreenshotFrame({
  image,
  label,
  onExpand,
}: {
  image: ProjectImage;
  label?: 'Before' | 'After';
  onExpand: () => void;
}) {
  return (
    <figure className="adsk-panel overflow-hidden">
      <button
        type="button"
        onClick={onExpand}
        className="relative bg-[var(--adsk-panel-alt)] aspect-[16/10] overflow-hidden w-full cursor-zoom-in border-0 p-0 text-left"
        aria-label={`View enlarged: ${image.alt}`}
      >
        {label && (
          <span
            className={`absolute top-2 left-2 z-10 px-2 py-0.5 text-[11px] font-semibold rounded-[2px] pointer-events-none ${
              label === 'Before' ? 'bg-amber-100 text-amber-900' : 'bg-emerald-100 text-emerald-900'
            }`}
          >
            {label}
          </span>
        )}
        <ImageWithFallback
          src={image.src}
          alt={image.alt}
          className="w-full h-full object-cover object-top pointer-events-none"
        />
      </button>
      <figcaption className="border-t border-[var(--border-color)] bg-[var(--adsk-panel-alt)] px-3 py-2.5 text-[12px] leading-relaxed text-[var(--text-muted)]">
        {image.caption}
      </figcaption>
    </figure>
  );
}

/** "Visual Evidence": screenshots as a grid or carousel, an optional before/after pair, and a lightbox. */
export function ProjectGallery({ images, carousel = false, comparePair, headingId }: ProjectGalleryProps) {
  const lightboxImages = useMemo(() => {
    const list = [...images];
    if (comparePair) list.push(...comparePair);
    return list;
  }, [images, comparePair]);

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  }, []);

  const lightboxPrev = useCallback(() => {
    setLightboxIndex((i) => (i - 1 + lightboxImages.length) % lightboxImages.length);
  }, [lightboxImages.length]);

  const lightboxNext = useCallback(() => {
    setLightboxIndex((i) => (i + 1) % lightboxImages.length);
  }, [lightboxImages.length]);

  if (images.length === 0 && !comparePair) return null;

  const lightboxImage = lightboxImages[lightboxIndex] ?? null;
  const showLightboxNav = lightboxImages.length > 1;

  return (
    <div>
      <h2
        id={headingId}
        className="mb-3 text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]"
      >
        Visual Evidence
      </h2>

      {images.length > 0 &&
        (carousel ? (
          <div className="mb-5">
            <ProjectCarousel images={images} />
          </div>
        ) : (
          <div
            className={`mb-5 grid gap-4 ${
              images.length === 1
                ? 'grid-cols-1'
                : images.length === 2
                  ? 'grid-cols-1 md:grid-cols-2'
                  : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {images.map((image, index) => (
              <ScreenshotFrame key={image.src} image={image} onExpand={() => openLightbox(index)} />
            ))}
          </div>
        ))}

      {comparePair && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <ScreenshotFrame
            image={comparePair[0]}
            label="Before"
            onExpand={() => openLightbox(images.length)}
          />
          <ScreenshotFrame
            image={comparePair[1]}
            label="After"
            onExpand={() => openLightbox(images.length + 1)}
          />
        </div>
      )}

      {!carousel && lightboxImages.length > 0 && (
        <ImageLightbox
          image={lightboxImage}
          open={lightboxOpen}
          onOpenChange={setLightboxOpen}
          onPrevious={showLightboxNav ? lightboxPrev : undefined}
          onNext={showLightboxNav ? lightboxNext : undefined}
          positionLabel={showLightboxNav ? `${lightboxIndex + 1} / ${lightboxImages.length}` : undefined}
        />
      )}
    </div>
  );
}
