import { useCallback, useEffect, useRef, useState } from 'react';

export type SmearItem = { src: string; alt: string; title?: string; caption?: string };

export type SmearCarouselProps = {
  items: SmearItem[];
  onOpen?: (index: number) => void;
  onActiveChange?: (index: number) => void;
  radius?: number;
  aspectRatio?: number;
  className?: string;
};

/** A native scroll-snap image carousel: browser-decoded images, no WebGL dependency. */
export function SmearCarousel({
  items,
  onOpen,
  onActiveChange,
  radius = 14,
  aspectRatio = 1.3,
  className = '',
}: SmearCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);

  const setCurrent = useCallback((index: number) => {
    const next = Math.max(0, Math.min(items.length - 1, index));
    if (next === activeRef.current) return;
    activeRef.current = next;
    setActive(next);
    onActiveChange?.(next);
  }, [items.length, onActiveChange]);

  const updateFromScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.getBoundingClientRect().left + track.clientWidth / 2;
    let closest = 0;
    let closestDistance = Infinity;
    cardRefs.current.forEach((card, index) => {
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const distance = Math.abs(rect.left + rect.width / 2 - center);
      if (distance < closestDistance) {
        closest = index;
        closestDistance = distance;
      }
    });
    setCurrent(closest);
  }, [setCurrent]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        updateFromScroll();
      });
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    const resize = new ResizeObserver(onScroll);
    resize.observe(track);
    onScroll();
    return () => {
      track.removeEventListener('scroll', onScroll);
      resize.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [updateFromScroll]);

  const move = (delta: number) => {
    const next = (activeRef.current + delta + items.length) % items.length;
    cardRefs.current[next]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    setCurrent(next);
  };

  return (
    <div
      className={`smear-carousel ${className}`}
      role="region"
      aria-roledescription="carousel"
      aria-label="Certificates"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') { event.preventDefault(); move(1); }
        if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1); }
      }}
    >
      <div ref={trackRef} className="smear-carousel-track">
        {items.map((item, index) => (
          <button
            ref={(node) => { cardRefs.current[index] = node; }}
            key={item.src}
            type="button"
            className={`smear-carousel-card${index === active ? ' is-active' : ''}`}
            style={{ aspectRatio, borderRadius: radius }}
            aria-label={`Open certificate: ${item.title ?? item.alt}`}
            aria-current={index === active ? 'true' : undefined}
            onFocus={() => setCurrent(index)}
            onClick={() => { setCurrent(index); onOpen?.(index); }}
          >
            <img
              src={item.src}
              alt={item.alt}
              loading={index === 0 ? 'eager' : 'lazy'}
              fetchPriority={index === 0 ? 'high' : 'auto'}
              decoding="async"
            />
            <span className="smear-carousel-card-caption">{item.title ?? item.alt}</span>
          </button>
        ))}
      </div>

      <div className="smear-carousel-controls">
        <button type="button" onClick={() => move(-1)} aria-label="Previous certificate">←</button>
        <div className="smear-carousel-caption" aria-live="polite">
          <span className="smear-title">{items[active]?.title ?? items[active]?.alt}</span>
          {items[active]?.caption && <span className="smear-subtitle">{items[active].caption}</span>}
          <span className="smear-count">{String(active + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span>
        </div>
        <button type="button" onClick={() => move(1)} aria-label="Next certificate">→</button>
      </div>
    </div>
  );
}

export default SmearCarousel;
