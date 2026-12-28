import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ZoomIn, ZoomOut, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';

export interface LightboxSlide {
  src: string;
  caption: string;
  counter: string;
  isCad?: boolean;
}

interface LightboxProps {
  slides: LightboxSlide[];
  index: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 4;

function getDistance(p1: { x: number; y: number }, p2: { x: number; y: number }) {
  return Math.hypot(p2.x - p1.x, p2.y - p1.y);
}

export function Lightbox({ slides, index, onClose, onChangeIndex }: LightboxProps) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [interacting, setInteracting] = useState(false);

  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinchStartDistRef = useRef<number | null>(null);
  const pinchStartZoomRef = useRef<number>(1);
  const panStartRef = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);

  const active = index !== null && slides[index] ? slides[index] : null;

  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    pointersRef.current.clear();
    pinchStartDistRef.current = null;
    panStartRef.current = null;
  }, [index]);

  useEffect(() => {
    if (index === null) return;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((index + 1) % slides.length);
      if (e.key === 'ArrowLeft') onChangeIndex((index - 1 + slides.length) % slides.length);
      if (e.key === '+' || e.key === '=') {
        setZoom((z) => Math.min(MAX_ZOOM, +(z + 0.5).toFixed(2)));
      }
      if (e.key === '-') {
        setZoom((z) => {
          const next = Math.max(MIN_ZOOM, +(z - 0.5).toFixed(2));
          if (next === 1) setPan({ x: 0, y: 0 });
          return next;
        });
      }
      if (e.key === '0') {
        setZoom(1);
        setPan({ x: 0, y: 0 });
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [index, slides.length, onClose, onChangeIndex]);

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.35 : -0.35;
    setZoom((z) => {
      const next = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, +(z + delta).toFixed(2)));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    setInteracting(true);

    if (pointersRef.current.size === 2) {
      const pts = Array.from(pointersRef.current.values());
      pinchStartDistRef.current = getDistance(pts[0], pts[1]);
      pinchStartZoomRef.current = zoom;
      panStartRef.current = null;
    } else if (pointersRef.current.size === 1 && zoom > 1) {
      panStartRef.current = { x: e.clientX, y: e.clientY, ox: pan.x, oy: pan.y };
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointersRef.current.has(e.pointerId)) return;
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointersRef.current.size === 2 && pinchStartDistRef.current) {
      const pts = Array.from(pointersRef.current.values());
      const dist = getDistance(pts[0], pts[1]);
      const ratio = dist / pinchStartDistRef.current;
      const next = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, +(pinchStartZoomRef.current * ratio).toFixed(2)));
      setZoom(next);
      if (next === 1) setPan({ x: 0, y: 0 });
    } else if (pointersRef.current.size === 1 && panStartRef.current) {
      setPan({
        x: panStartRef.current.ox + (e.clientX - panStartRef.current.x),
        y: panStartRef.current.oy + (e.clientY - panStartRef.current.y),
      });
    }
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    pointersRef.current.delete(e.pointerId);
    if (pointersRef.current.size < 2) {
      pinchStartDistRef.current = null;
    }
    if (pointersRef.current.size === 0) {
      panStartRef.current = null;
      setInteracting(false);
    }
  };

  return (
    <AnimatePresence>
      {active && index !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col bg-surface/95 backdrop-blur-xl transition-colors duration-500 ease-out"
          data-lenis-prevent
          onClick={onClose}
        >
          {/* Top Bar */}
          <div
            className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border-hairline bg-card/85 px-4 sm:px-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <span className="truncate text-[13px] sm:text-[14px] font-medium text-ink">
                {active.caption}
              </span>
              <span className="shrink-0 text-[12px] sm:text-[13px] tabular-nums text-muted">
                {active.counter}
              </span>
              {active.isCad && (
                <span className="hidden rounded-full border border-border-hairline bg-media px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-muted sm:inline-block">
                  2D / Technical
                </span>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-1 sm:gap-2">
              <button
                type="button"
                onClick={() => {
                  const next = Math.max(MIN_ZOOM, +(zoom - 0.5).toFixed(2));
                  setZoom(next);
                  if (next === 1) setPan({ x: 0, y: 0 });
                }}
                aria-label="Zoom out"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border-hairline bg-surface text-ink transition hover:bg-media cursor-pointer"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <span className="w-10 text-center text-[12px] font-medium tabular-nums text-muted">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(MAX_ZOOM, +(z + 0.5).toFixed(2)))}
                aria-label="Zoom in"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border-hairline bg-surface text-ink transition hover:bg-media cursor-pointer"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setZoom(1);
                  setPan({ x: 0, y: 0 });
                }}
                aria-label="Reset zoom"
                className="hidden sm:flex h-9 w-9 items-center justify-center rounded-full border border-border-hairline bg-surface text-ink transition hover:bg-media cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close lightbox"
                className="ml-1 flex h-9 w-9 items-center justify-center rounded-full bg-pill-bg text-pill-ink transition hover:opacity-85 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Stage */}
          <div
            className="relative flex flex-1 items-center justify-center overflow-hidden bg-media/40 p-3 sm:p-10"
            onWheel={handleWheel}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
              onDoubleClick={() => {
                if (zoom > 1) {
                  setZoom(1);
                  setPan({ x: 0, y: 0 });
                } else {
                  setZoom(2);
                }
              }}
              className={`relative flex max-h-full max-w-full items-center justify-center touch-none select-none ${
                zoom > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'
              }`}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={active.src}
                  src={active.src}
                  alt={active.caption}
                  draggable={false}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{
                    opacity: 1,
                    scale: zoom,
                    x: pan.x,
                    y: pan.y,
                  }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={
                    interacting
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 320, damping: 30 }
                  }
                  className={`max-h-[calc(100vh-11rem)] max-w-[92vw] rounded-xl object-contain ${
                    active.isCad
                      ? 'cad-sheet p-2 sm:p-3 shadow-2xl ring-1 ring-border-hairline'
                      : 'shadow-2xl'
                  }`}
                />
              </AnimatePresence>
            </div>

            {/* Prev / Next arrows */}
            {slides.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => onChangeIndex((index - 1 + slides.length) % slides.length)}
                  aria-label="Previous image"
                  className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-border-hairline bg-card/90 text-ink shadow-md backdrop-blur-md transition hover:bg-media cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => onChangeIndex((index + 1) % slides.length)}
                  aria-label="Next image"
                  className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-border-hairline bg-card/90 text-ink shadow-md backdrop-blur-md transition hover:bg-media cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          {/* Bottom hint */}
          <div
            className="flex h-11 shrink-0 items-center justify-center border-t border-border-hairline bg-card/85 px-4 text-center text-[11px] sm:text-[12px] text-muted"
            onClick={(e) => e.stopPropagation()}
          >
            Pinch, scroll, or double-tap to zoom · Drag to pan · Esc to close
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
