import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type WheelEvent as ReactWheelEvent,
} from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';
import { ImageWithFallback } from '@/components/shared/ImageWithFallback';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import type { ProjectImage } from '@/content/projects';

const MIN_ZOOM = 1;
const MAX_ZOOM = 4;
const ZOOM_STEP = 0.25;

function clampZoom(value: number) {
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, value));
}

/** The enlarged image with wheel/button zoom and drag-to-pan. */
function ExpandedImagePanel({ image }: { image: ProjectImage }) {
  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragOrigin = useRef({ x: 0, y: 0, panX: 0, panY: 0 });

  const resetZoom = useCallback(() => {
    setScale(1);
    setPan({ x: 0, y: 0 });
  }, []);

  useEffect(() => {
    resetZoom();
  }, [image.src, resetZoom]);

  const zoomIn = useCallback(() => {
    setScale((s) => clampZoom(s + ZOOM_STEP));
  }, []);

  const zoomOut = useCallback(() => {
    setScale((s) => {
      const next = clampZoom(s - ZOOM_STEP);
      if (next <= MIN_ZOOM) setPan({ x: 0, y: 0 });
      return next;
    });
  }, []);

  const handleWheel = useCallback((e: ReactWheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP;
    setScale((s) => {
      const next = clampZoom(s + delta);
      if (next <= MIN_ZOOM) setPan({ x: 0, y: 0 });
      return next;
    });
  }, []);

  const handlePointerDown = useCallback(
    (e: ReactPointerEvent) => {
      if (scale <= 1) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      setDragging(true);
      dragOrigin.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
    },
    [pan.x, pan.y, scale],
  );

  const handlePointerMove = useCallback(
    (e: ReactPointerEvent) => {
      if (!dragging) return;
      setPan({
        x: dragOrigin.current.panX + (e.clientX - dragOrigin.current.x),
        y: dragOrigin.current.panY + (e.clientY - dragOrigin.current.y),
      });
    },
    [dragging],
  );

  const handlePointerUp = useCallback((e: ReactPointerEvent) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setDragging(false);
  }, []);

  const zoomPercent = Math.round(scale * 100);

  return (
    <div
      className="relative w-full h-[min(85vh,720px)] min-h-[200px] overflow-hidden bg-[#0f1419] touch-none"
      onWheel={handleWheel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{ cursor: scale > 1 ? (dragging ? 'grabbing' : 'grab') : 'default' }}
    >
      <div className="flex h-full w-full items-center justify-center">
        <div
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})`,
            transition: dragging ? 'none' : 'transform 0.15s ease-out',
          }}
        >
          <ImageWithFallback
            src={image.src}
            alt={image.alt}
            className="max-w-full max-h-[min(85vh,720px)] w-auto h-auto object-contain select-none pointer-events-none"
            draggable={false}
          />
        </div>
      </div>

      <div
        className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 rounded-full border border-[var(--border-color)] bg-white/95 p-1 shadow-sm"
        onPointerDown={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            zoomOut();
          }}
          disabled={scale <= MIN_ZOOM}
          className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-dark)] hover:bg-[var(--section-bg)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          aria-label="Zoom out"
        >
          <ZoomOut className="h-4 w-4" />
        </button>
        <span className="min-w-[3rem] text-center text-xs font-medium text-[var(--text-dark)] tabular-nums">
          {zoomPercent}%
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            zoomIn();
          }}
          disabled={scale >= MAX_ZOOM}
          className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-dark)] hover:bg-[var(--section-bg)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          aria-label="Zoom in"
        >
          <ZoomIn className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            resetZoom();
          }}
          disabled={scale === 1 && pan.x === 0 && pan.y === 0}
          className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-dark)] hover:bg-[var(--section-bg)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer border-l border-[var(--border-color)] ml-0.5 pl-1"
          aria-label="Reset zoom"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

export interface ImageLightboxProps {
  image: ProjectImage | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onPrevious?: () => void;
  onNext?: () => void;
  positionLabel?: string;
}

/** Modal image viewer with zoom, caption, and previous/next navigation (also via arrow keys). */
export function ImageLightbox({
  image,
  open,
  onOpenChange,
  onPrevious,
  onNext,
  positionLabel,
}: ImageLightboxProps) {
  const showNav = Boolean(onPrevious && onNext);

  useEffect(() => {
    if (!open || !showNav) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') onPrevious?.();
      if (e.key === 'ArrowRight') onNext?.();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, showNav, onPrevious, onNext]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[min(1100px,calc(100%-2rem))] w-full gap-0 border-[var(--border-color)] bg-white p-0 overflow-hidden sm:max-w-[min(1100px,calc(100%-2rem))] [&>button.absolute]:hidden">
        <DialogTitle className="sr-only">Enlarged screenshot</DialogTitle>
        <DialogDescription className="sr-only">
          {image?.caption ?? 'Enlarged project screenshot'}
        </DialogDescription>

        <div className="relative">
          {image && <ExpandedImagePanel key={image.src} image={image} />}
          {positionLabel && (
            <span className="absolute top-3 left-3 z-30 px-2.5 py-1 text-xs font-medium rounded-md bg-white/90 text-[var(--text-dark)] pointer-events-none">
              {positionLabel}
            </span>
          )}
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="absolute top-3 right-3 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[var(--text-dark)] border border-[var(--border-color)] shadow-sm hover:bg-white cursor-pointer"
            aria-label="Close enlarged view"
          >
            <X className="h-5 w-5" />
          </button>
          {showNav && (
            <>
              <button
                type="button"
                onClick={onPrevious}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[var(--text-dark)] border border-[var(--border-color)] shadow-sm hover:bg-white cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={onNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[var(--text-dark)] border border-[var(--border-color)] shadow-sm hover:bg-white cursor-pointer"
                aria-label="Next image"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {image && (
          <p className="px-4 py-3 text-sm text-[var(--text-muted)] border-t border-[var(--border-color)] bg-white leading-relaxed">
            {image.caption}
          </p>
        )}
      </DialogContent>
    </Dialog>
  );
}
