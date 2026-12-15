import { useEffect, useRef, type CSSProperties, type HTMLAttributes } from 'react';

type GridPulseProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  cell?: number;
  reach?: number;
  ambient?: number;
  maxLit?: number;
  avoid?: string;
};

type LitCell = {
  col: number;
  row: number;
  colour: string;
  dim: number;
  born: number;
  until: number;
};

const LIGHT_TINTS = [88, 80, 72, 64, 56];
const DARK_TINTS = [72, 65, 58, 51, 44];
const easeOut = (value: number) => 1 - (1 - value) ** 2;
const easeIn = (value: number) => value * value;

/** A pointer-reactive color grid, confined to its positioned parent. */
export function GridPulse({
  cell = 24,
  reach = 2.6,
  ambient = 2,
  maxLit = 180,
  avoid = '[data-grid-avoid]',
  className,
  style,
  ...props
}: GridPulseProps) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = box.current;
    const paper = canvas.current;
    const context = paper?.getContext('2d');
    if (!element || !paper || !context) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let cols = 1;
    let rows = 1;
    let width = 0;
    let height = 0;
    let textBounds: DOMRect[] = [];
    let tints = LIGHT_TINTS;
    const cells = new Map<string, LitCell>();
    const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });

    const readTheme = () => {
      if (!probe) return;
      probe.clearRect(0, 0, 1, 1);
      probe.fillStyle = getComputedStyle(element).color;
      probe.fillRect(0, 0, 1, 1);
      const [red, green, blue] = probe.getImageData(0, 0, 1, 1).data;
      const lightText = (0.2126 * red + 0.7152 * green + 0.0722 * blue) / 255 > 0.5;
      tints = lightText ? DARK_TINTS : LIGHT_TINTS;
    };

    const measureText = () => {
      const bounds = element.getBoundingClientRect();
      const scope = element.parentElement ?? document;
      textBounds = [...scope.querySelectorAll(avoid)].flatMap((node) => {
        const range = document.createRange();
        range.selectNodeContents(node);
        const lines = [...range.getClientRects()].filter((rect) => rect.width > 0 && rect.height > 0);
        const rects = lines.length ? lines : [node.getBoundingClientRect()];
        return rects.map((rect) => new DOMRect(
          rect.left - bounds.left - 5,
          rect.top - bounds.top - 5,
          rect.width + 10,
          rect.height + 10,
        ));
      });
    };

    let frame = 0;
    const draw = (now: number) => {
      frame = 0;
      context.clearRect(0, 0, width, height);
      for (const [key, lit] of cells) {
        let alpha: number;
        if (now < lit.until) {
          alpha = easeOut(Math.min(1, (now - lit.born) / 160));
        } else {
          const fade = (now - lit.until) / 750;
          if (fade >= 1) {
            cells.delete(key);
            continue;
          }
          alpha = 1 - easeIn(fade);
        }
        context.globalAlpha = alpha * lit.dim;
        context.fillStyle = lit.colour;
        context.fillRect(lit.col * cell + 1, lit.row * cell + 1, cell - 1, cell - 1);
      }
      context.globalAlpha = 1;
      if (cells.size) frame = requestAnimationFrame(draw);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const measure = () => {
      width = element.clientWidth;
      height = element.clientHeight;
      cols = Math.max(1, Math.ceil(width / cell));
      rows = Math.max(1, Math.ceil(height / cell));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      paper.width = Math.round(width * dpr);
      paper.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      readTheme();
      measureText();
      wake();
    };

    const brightness = (col: number, row: number) => {
      const x = col * cell + cell / 2;
      const y = row * cell + cell / 2;
      let nearest = Number.POSITIVE_INFINITY;
      for (const rect of textBounds) {
        const dx = Math.max(rect.left - x, 0, x - rect.right);
        const dy = Math.max(rect.top - y, 0, y - rect.bottom);
        nearest = Math.min(nearest, Math.hypot(dx, dy));
        if (!nearest) break;
      }
      if (!Number.isFinite(nearest)) return 1;
      return 0.13 + 0.87 * Math.min(1, nearest / (2.2 * cell));
    };

    const colourFor = (row: number) => {
      const progress = rows > 1 ? Math.min(1, row / (rows - 1)) : 0;
      const hue = ((60 - progress * 270) % 360 + 360) % 360;
      return `hsl(${Math.round(hue)} 94% ${tints[Math.floor(Math.random() * tints.length)]}%)`;
    };

    const light = (col: number, row: number, hold: number) => {
      if (col < 0 || row < 0 || col >= cols || row >= rows || cells.size >= maxLit) return;
      const key = `${col},${row}`;
      const now = performance.now();
      const previous = cells.get(key);
      if (previous && now < previous.until) return;
      let born = now;
      if (previous) {
        const faded = 1 - easeIn(Math.min(1, (now - previous.until) / 750));
        born = now - (1 - Math.sqrt(1 - faded)) * 160;
      }
      cells.set(key, {
        col,
        row,
        colour: previous?.colour ?? colourFor(row),
        dim: brightness(col, row),
        born,
        until: now + hold,
      });
      wake();
    };

    let pending = 0;
    let pointer: { x: number; y: number } | null = null;
    const paint = () => {
      pending = 0;
      if (!pointer) return;
      const centerCol = Math.floor(pointer.x / cell);
      const centerRow = Math.floor(pointer.y / cell);
      const span = Math.ceil(reach);
      for (let dy = -span; dy <= span; dy++) {
        for (let dx = -span; dx <= span; dx++) {
          const distance = Math.hypot(dx, dy);
          if (distance > reach || Math.random() > 1 - distance / (reach + 0.6)) continue;
          light(centerCol + dx, centerRow + dy, 260 + Math.random() * 900);
        }
      }
    };
    const onPointerMove = (event: PointerEvent) => {
      const bounds = element.getBoundingClientRect();
      pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
      if (!pending) pending = requestAnimationFrame(paint);
    };

    let visible = true;
    let beat = 0;
    const drift = () => {
      beat = window.setTimeout(drift, 1400 + Math.random() * 1800);
      if (!visible || document.hidden) return;
      for (let index = 0; index < ambient; index++) {
        light(Math.floor(Math.random() * cols), Math.floor(Math.random() * rows), 900 + Math.random() * 1600);
      }
    };
    beat = window.setTimeout(drift, 500);

    const sight = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
    });
    sight.observe(element);
    const resize = new ResizeObserver(measure);
    resize.observe(element);
    let recheck = 0;
    const mutation = new MutationObserver(() => {
      if (recheck) return;
      recheck = requestAnimationFrame(() => {
        recheck = 0;
        measureText();
      });
    });
    mutation.observe(element.parentElement ?? document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });
    const theme = new MutationObserver(readTheme);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style', 'data-theme'] });
    const scheme = window.matchMedia('(prefers-color-scheme: dark)');
    scheme.addEventListener('change', readTheme);
    measure();
    document.fonts?.ready.then(measureText).catch(() => {});
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      sight.disconnect();
      resize.disconnect();
      mutation.disconnect();
      if (recheck) cancelAnimationFrame(recheck);
      theme.disconnect();
      scheme.removeEventListener('change', readTheme);
      if (frame) cancelAnimationFrame(frame);
      if (pending) cancelAnimationFrame(pending);
      window.clearTimeout(beat);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [ambient, avoid, cell, maxLit, reach]);

  const mergedStyle = {
    '--grid-pulse-cell': `${cell}px`,
    ...style,
  } as CSSProperties;

  return (
    <div
      ref={box}
      aria-hidden="true"
      className={`grid-pulse${className ? ` ${className}` : ''}`}
      style={mergedStyle}
      {...props}
    >
      <canvas ref={canvas} className="grid-pulse-canvas" />
    </div>
  );
}
