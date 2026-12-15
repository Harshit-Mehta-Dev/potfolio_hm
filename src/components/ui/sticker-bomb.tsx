import { useEffect, useMemo, useRef, type ReactNode } from 'react';

const O = `stroke="#121212" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"`;

/* 12 Tech & Cloud Computing die-cut stickers */
export const techArt: Record<string, string> = {
  cloud: `<path d="M26 70h48a16 16 0 0 0 2-32 22 22 0 0 0-42-6 18 18 0 0 0-8 38z" fill="#60D5FA" ${O}/><circle cx="43" cy="53" r="3" fill="#121212"/><circle cx="57" cy="53" r="3" fill="#121212"/><path d="M45 60q5 5 10 0" fill="none" ${O}/>`,
  terminal: `<rect x="12" y="18" width="76" height="64" rx="12" fill="#1E1B24" ${O}/><path d="M26 40l14 10-14 10" fill="none" stroke="#FC9E42" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M48 60h22" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>`,
  k8s: `<polygon points="50,10 85,30 85,70 50,90 15,70 15,30" fill="#326CE5" ${O}/><circle cx="50" cy="50" r="14" fill="none" stroke="#fff" stroke-width="4.5"/><path d="M50 22v14M50 64v14M26 36l12 7M62 57l12 7M74 36l-12 7M38 57l-12 7" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
  docker: `<path d="M14 54h72c0 18-14 28-36 28S14 72 14 54z" fill="#2496ED" ${O}/><rect x="24" y="40" width="12" height="12" rx="2" fill="#fff" ${O}/><rect x="38" y="40" width="12" height="12" rx="2" fill="#fff" ${O}/><rect x="52" y="40" width="12" height="12" rx="2" fill="#fff" ${O}/><rect x="38" y="26" width="12" height="12" rx="2" fill="#fff" ${O}/><rect x="52" y="26" width="12" height="12" rx="2" fill="#fff" ${O}/>`,
  cpu: `<rect x="24" y="24" width="52" height="52" rx="10" fill="#FF7A59" ${O}/><rect x="36" y="36" width="28" height="28" rx="4" fill="#FFD447" ${O}/><path d="M36 12v12M50 12v12M64 12v12M36 76v12M50 76v12M64 76v12M12 36h12M12 50h12M12 64h12M76 36h12M76 50h12M76 64h12" ${O}/>`,
  code: `<rect x="12" y="20" width="76" height="60" rx="12" fill="#A35BFF" ${O}/><path d="M36 38L22 50l14 12M64 38l14 10-14 12M54 34L46 66" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
  server: `<rect x="16" y="16" width="68" height="20" rx="6" fill="#2FD27A" ${O}/><rect x="16" y="40" width="68" height="20" rx="6" fill="#2FD27A" ${O}/><rect x="16" y="64" width="68" height="20" rx="6" fill="#2FD27A" ${O}/><circle cx="28" cy="26" r="3.5" fill="#fff"/><circle cx="28" cy="50" r="3.5" fill="#fff"/><circle cx="28" cy="74" r="3.5" fill="#fff"/><path d="M44 26h28M44 50h28M44 74h28" stroke="#121212" stroke-width="4" stroke-linecap="round"/>`,
  rocket: `<path d="M50 10c16 14 20 34 16 54H34c-4-20 0-40 16-54z" fill="#FF4FA3" ${O}/><circle cx="50" cy="40" r="9" fill="#60D5FA" ${O}/><path d="M34 52l-14 14h14M66 52l14 14H66" fill="#FFD447" ${O}/><path d="M42 64l8 22 8-22" fill="#FC9E42" ${O}/>`,
  shield: `<path d="M50 10l32 12v24c0 22-14 36-32 44-18-8-32-22-32-44V22z" fill="#3FD0FF" ${O}/><path d="M36 48l10 10 20-20" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
  git: `<circle cx="32" cy="26" r="10" fill="#FC9E42" ${O}/><circle cx="32" cy="74" r="10" fill="#FC9E42" ${O}/><circle cx="70" cy="42" r="10" fill="#FC9E42" ${O}/><path d="M32 36v28M32 54c0-12 38-2 38-12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
  bolt: `<path d="M58 10L22 54h22l-8 36 42-50H56l10-30z" fill="#FFE14D" ${O}/>`,
  database: `<ellipse cx="50" cy="24" rx="30" ry="11" fill="#FF9D2E" ${O}/><path d="M20 24v52c0 6 13.4 11 30 11s30-5 30-11V24" fill="#FF7A59" ${O}/><path d="M20 42c0 6 13.4 11 30 11s30-5 30-11M20 60c0 6 13.4 11 30 11s30-5 30-11" fill="none" ${O}/>`,
};

export const stickerNames = Object.keys(techArt);

export function sticker(name: string, lift = 1) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -12 124 124" width="248" height="248"><defs><filter id="cut" x="-25%" y="-25%" width="150%" height="150%"><feMorphology in="SourceAlpha" operator="dilate" radius="5.5" result="edge"/><feFlood flood-color="#ffffff"/><feComposite in2="edge" operator="in" result="border"/><feGaussianBlur in="edge" stdDeviation="${3.5 * lift}"/><feOffset dy="${4 * lift}" result="blur"/><feFlood flood-color="#000000" flood-opacity="${0.45 * lift}"/><feComposite in2="blur" operator="in" result="shadow"/><feMerge><feMergeNode in="shadow"/><feMergeNode in="border"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#cut)">${techArt[name]}</g></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function outline(name: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -12 124 124" width="248" height="248"><defs><filter id="cut" x="-25%" y="-25%" width="150%" height="150%"><feMorphology in="SourceAlpha" operator="dilate" radius="5.5" result="edge"/><feFlood flood-color="#000000"/><feComposite in2="edge" operator="in"/></filter></defs><g filter="url(#cut)">${techArt[name]}</g></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

type Props = {
  stickers?: string[];
  initial?: number;
  limit?: number;
  size?: number;
  children?: ReactNode;
  id?: string;
};

type P2 = [number, number];

type Stuck = {
  el: HTMLDivElement;
  front: HTMLImageElement;
  flap: HTMLDivElement;
  back: HTMLDivElement;
  fx: number;
  fy: number;
  rot: number;
  k: number;
  born: number;
  tumble: number;
  d: P2;
  dv: P2;
  aim: P2;
  off: null | { at: number; vx: number; vy: number; spin: number; dir: P2 };
};

const EDGE = 0.44;
const CONTROL = 'header, a, button, input, textarea, select, label, [data-bomb-ignore]';

function getAudioCtx() {
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  return AudioCtx ? new AudioCtx() : null;
}

function playSlapSound() {
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(65, now + 0.08);

    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.095);
  } catch {
    // Ignore if audio is blocked
  }
}

function playPeelSound() {
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const bufferSize = Math.floor(ctx.sampleRate * 0.16);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(3200, now + 0.15);
    filter.Q.value = 1.4;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
  } catch {
    // Ignore if audio is blocked
  }
}

const rand = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

const halfBox = (s: number, m: P2, n: P2, keep: 1 | -1) => {
  const box: P2[] = [
    [0, 0],
    [s, 0],
    [s, s],
    [0, s],
  ];
  const side = (p: P2) => ((p[0] - m[0]) * n[0] + (p[1] - m[1]) * n[1]) * keep;
  const out: P2[] = [];
  box.forEach((a, i) => {
    const b = box[(i + 1) % 4];
    const fa = side(a);
    const fb = side(b);
    if (fa >= 0) out.push(a);
    if ((fa >= 0) !== (fb >= 0)) {
      const t = fa / (fa - fb);
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
  });
  return out.length < 3
    ? 'polygon(0 0, 0 0, 0 0)'
    : `polygon(${out.map((p) => `${p[0].toFixed(1)}px ${p[1].toFixed(1)}px`).join(', ')})`;
};

export function StickerBomb({
  stickers,
  initial = 6,
  limit = 18,
  size = 0.82,
  children,
  id,
}: Props) {
  const host = useRef<HTMLElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const ghost = useRef<HTMLImageElement>(null);
  const settings = useRef({ limit, size });

  useEffect(() => {
    settings.current = { limit, size };
  });

  const faces = useMemo(
    () =>
      stickers
        ? stickers.map((src) => ({ src, mask: src, held: src }))
        : stickerNames.map((name) => ({
            src: sticker(name, 0.45),
            mask: outline(name),
            held: sticker(name),
          })),
    [stickers]
  );

  useEffect(() => {
    const el = host.current!;
    const root = layer.current!;
    const hand = ghost.current!;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const all: Stuck[] = [];
    const cpuFace = stickers ? -1 : stickerNames.indexOf('cpu');

    let deck: number[] = [];
    let last = -1;
    const draw = () => {
      if (!deck.length) {
        deck = faces
          .map((_, i) => i)
          .filter((i) => i !== cpuFace)
          .sort(() => Math.random() - 0.5);
        if (deck[deck.length - 1] === last && deck.length > 1) deck.unshift(deck.pop()!);
      }
      last = deck.pop()!;
      return last;
    };
    let next = draw();
    hand.src = faces[next].held;

    const box = () => el.getBoundingClientRect();
    const sizeFor = (w: number, h: number) =>
      (w < 640 ? clamp(w * 0.24, 68, 140) : clamp(Math.min(w, h) * 0.2, 86, 180)) *
      settings.current.size;

    const make = (
      face: number,
      fx: number,
      fy: number,
      rot: number,
      k: number,
      born: number
    ) => {
      const node = document.createElement('div');
      if (face === cpuFace) node.classList.add('sticker-bomb-name-chip');
      node.style.position = 'absolute';
      node.style.top = '0';
      node.style.left = '0';
      node.style.willChange = 'transform';
      node.style.opacity = '0';

      const front = document.createElement('img');
      front.src = faces[face].src;
      front.alt = '';
      front.draggable = false;
      front.style.position = 'absolute';
      front.style.inset = '0';
      front.style.width = '100%';
      front.style.height = '100%';
      front.style.userSelect = 'none';

      const flap = document.createElement('div');
      flap.style.position = 'absolute';
      flap.style.inset = '0';
      flap.style.filter = 'drop-shadow(0 10px 12px rgba(0,0,0,0.38))';
      flap.style.display = 'none';

      const back = document.createElement('div');
      back.style.position = 'absolute';
      back.style.inset = '0';
      back.style.transformOrigin = 'top left';
      back.style.backgroundColor = '#efede6';
      Object.assign(back.style, {
        maskImage: `url("${faces[face].mask}")`,
        maskSize: '100% 100%',
        WebkitMaskImage: `url("${faces[face].mask}")`,
        WebkitMaskSize: '100% 100%',
      });

      const through = document.createElement('img');
      through.src = faces[face].src;
      through.alt = '';
      through.style.position = 'absolute';
      through.style.inset = '0';
      through.style.width = '100%';
      through.style.height = '100%';
      through.style.opacity = '0.1';
      through.style.filter = 'grayscale(1)';
      back.append(through);
      flap.append(back);
      node.append(front, flap);
      root.append(node);

      const s: Stuck = {
        el: node,
        front,
        flap,
        back,
        fx,
        fy,
        rot,
        k,
        born,
        tumble: Math.random() < 0.5 ? -1 : 1,
        d: [0, 0],
        dv: [0, 0],
        aim: [1, 0],
        off: null,
      };
      all.push(s);
      return s;
    };

    const peelOff = (s: Stuck, vx: number, vy: number, now: number) => {
      playPeelSound();
      const len = Math.hypot(s.d[0], s.d[1]);
      const a = Math.random() * Math.PI * 2;
      s.off = {
        at: now,
        vx: clamp(vx, -1600, 1600),
        vy: clamp(vy, -1600, 1600) - 420,
        spin: (Math.random() - 0.5) * 160,
        dir: len > 1 ? [s.d[0] / len, s.d[1] / len] : [Math.cos(a), Math.sin(a)],
      };
      root.append(s.el);
    };

    const slap = (x: number, y: number, now: number) => {
      playSlapSound();
      const b = box();
      make(
        next,
        x / b.width,
        y / b.height,
        (Math.random() - 0.5) * 44,
        0.85 + Math.random() * 0.3,
        now
      );
      next = draw();
      hand.src = faces[next].held;
      handPop = 0;
      const stuck = all.filter((s) => !s.off);
      const cap = b.width < 640 ? Math.min(settings.current.limit, 10) : settings.current.limit;
      stuck
        .slice(0, Math.max(0, stuck.length - cap))
        .forEach((s) => peelOff(s, (Math.random() - 0.5) * 300, -80, now));
    };

    const local = (s: Stuck, x: number, y: number, w: number, h: number, S: number): P2 => {
      const vx = x - s.fx * w;
      const vy = y - s.fy * h;
      const r = (-s.rot * Math.PI) / 180;
      return [
        (vx * Math.cos(r) - vy * Math.sin(r)) / s.k + S / 2,
        (vx * Math.sin(r) + vy * Math.cos(r)) / s.k + S / 2,
      ];
    };

    const hit = (x: number, y: number) => {
      const b = box();
      const S = sizeFor(b.width, b.height);
      for (let i = all.length - 1; i >= 0; i--) {
        const s = all[i];
        if (s.off) continue;
        const p = local(s, x, y, b.width, b.height, S);
        if (Math.hypot(p[0] - S / 2, p[1] - S / 2) < S * 0.46) return s;
      }
      return null;
    };

    const pointer = { x: 0, y: 0, hx: 0, hy: 0, show: false, over: false, vx: 0, vy: 0, t: 0 };
    let handPop = 1;
    let drag: null | {
      s: Stuck;
      id: number;
      from: P2;
      d0: P2;
      sx: number;
      sy: number;
      moved: number;
    } = null;
    let press: null | { x: number; y: number } = null;
    let hovered: Stuck | null = null;

    const at = (e: PointerEvent): P2 => {
      const b = box();
      return [e.clientX - b.left, e.clientY - b.top];
    };

    const onMove = (e: PointerEvent) => {
      const [x, y] = at(e);
      const now = performance.now();
      const dt = Math.max(1, now - pointer.t) / 1000;
      pointer.vx += ((x - pointer.x) / dt - pointer.vx) * 0.4;
      pointer.vy += ((y - pointer.y) / dt - pointer.vy) * 0.4;
      pointer.x = x;
      pointer.y = y;
      pointer.t = now;
      pointer.show = e.pointerType !== 'touch';
      pointer.over = !!(e.target as Element).closest(CONTROL);
      if (drag) drag.moved = Math.max(drag.moved, Math.hypot(x - drag.sx, y - drag.sy));
    };

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 || (e.target as Element).closest(CONTROL)) return;
      onMove(e);
      const [x, y] = at(e);
      const s = hit(x, y);
      e.preventDefault();
      if (s) {
        const b = box();
        drag = {
          s,
          id: e.pointerId,
          from: local(s, x, y, b.width, b.height, sizeFor(b.width, b.height)),
          d0: [...s.d],
          sx: x,
          sy: y,
          moved: 0,
        };
        el.setPointerCapture(e.pointerId);
        root.append(s.el);
        all.splice(all.indexOf(s), 1);
        all.push(s);
      } else press = { x, y };
    };

    const onUp = (e: PointerEvent) => {
      const now = performance.now();
      if (drag && e.pointerId === drag.id) {
        const { s, moved } = drag;
        drag = null;
        const S = sizeFor(box().width, box().height);
        if (moved < 6) slap(pointer.x, pointer.y, now);
        else if (Math.hypot(s.d[0], s.d[1]) > S * 0.55) peelOff(s, pointer.vx, pointer.vy, now);
      } else if (press && e.type === 'pointerup') {
        const [x, y] = at(e);
        if (Math.hypot(x - press.x, y - press.y) < 8) slap(x, y, now);
      }
      press = null;
    };

    const onCancel = () => {
      drag = null;
      press = null;
    };
    const onLeave = () => {
      pointer.show = false;
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onCancel);
    el.addEventListener('pointerleave', onLeave);

    let visible = false;
    let seeded = false;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (!visible || seeded) return;
      seeded = true;
      const now = performance.now();
      // Place initial stickers in the open right-side & bottom spaces, never overlapping header or hero text
      const spots: P2[] = [
        [0.86, 0.24],
        [0.72, 0.27],
        [0.92, 0.42],
        [0.80, 0.46],
        [0.66, 0.52],
        [0.90, 0.62],
        [0.75, 0.68],
        [0.85, 0.78],
        [0.54, 0.80],
        [0.36, 0.82],
      ];
      const placeNameChip = cpuFace >= 0 && box().width >= 1440;
      if (placeNameChip) {
        make(cpuFace, 0.078, 0.405, -7, 0.64, now + 350);
      }
      for (let i = 0; i < initial - (placeNameChip ? 1 : 0); i++) {
        const [fx, fy] = spots[i % spots.length];
        make(
          draw(),
          placeNameChip ? spots[i + 1][0] : fx,
          placeNameChip ? spots[i + 1][1] : fy,
          (rand(i + 80) - 0.5) * 38,
          0.88 + rand(i + 120) * 0.24,
          now + 350 + i * 140
        );
      }
      next = draw();
      hand.src = faces[next].held;
    });
    io.observe(el);

    let frame = 0;
    let then = performance.now();
    let running = false;
    let onScreen = true;
    let quiet = performance.now() + 1500;
    const wake = () => {
      quiet = performance.now() + 1500;
      if (running || !onScreen) return;
      running = true;
      frame = requestAnimationFrame(tick);
    };

    const watch = new IntersectionObserver(
      ([e]) => {
        onScreen = e.isIntersecting;
        wake();
      },
      { rootMargin: '100px' }
    );
    const scrollTarget = el.closest('.page-scroll') ?? window;
    watch.observe(el);
    el.addEventListener('pointermove', wake, { passive: true });
    el.addEventListener('pointerdown', wake, { passive: true });
    el.addEventListener('wheel', wake, { passive: true });
    scrollTarget.addEventListener('scroll', wake, { passive: true });
    addEventListener('resize', wake);

    const fold = (s: Stuck, S: number) => {
      const len = Math.hypot(s.d[0], s.d[1]);
      if (len < 0.6) {
        if (s.flap.style.display !== 'none') {
          s.flap.style.display = 'none';
          s.front.style.clipPath = '';
        }
        return;
      }
      const n: P2 = [s.d[0] / len, s.d[1] / len];
      const c = S / 2;
      const m: P2 = [c - EDGE * S * n[0] + s.d[0] / 2, c - EDGE * S * n[1] + s.d[1] / 2];
      s.front.style.clipPath = halfBox(S, m, n, 1);
      s.flap.style.display = '';
      const mn = m[0] * n[0] + m[1] * n[1];
      s.back.style.transform = `matrix(${1 - 2 * n[0] * n[0]}, ${-2 * n[0] * n[1]}, ${-2 * n[0] * n[1]}, ${1 - 2 * n[1] * n[1]}, ${2 * mn * n[0]}, ${2 * mn * n[1]})`;
      s.back.style.clipPath = halfBox(S, m, n, -1);
      const angle = Math.atan2(-n[0], n[1]);
      const span = S * (Math.abs(n[0]) + Math.abs(n[1]));
      const s0 =
        (m[0] - (c + (n[0] * span) / 2)) * -n[0] + (m[1] - (c + (n[1] * span) / 2)) * -n[1];
      s.back.style.backgroundImage = `linear-gradient(${angle.toFixed(4)}rad, rgba(255,255,255,0) ${s0.toFixed(1)}px, rgba(255,255,255,0.85) ${(s0 + 1).toFixed(1)}px, rgba(255,255,255,0) ${(s0 + S * 0.16).toFixed(1)}px, rgba(0,0,0,0.16) ${(s0 + S * 0.75).toFixed(1)}px)`;
    };

    const tick = (now: number) => {
      // Keep the interaction animation alive only briefly after activity. Without reduced motion
      // the spring still settles visually, so continuing to update every sticker at 60fps while
      // the hero is idle just burns CPU and battery.
      if (!onScreen || now > quiet) {
        running = false;
        return;
      }
      frame = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - then) / 1000);
      then = now;
      if (!visible) return;
      const b = box();
      const w = b.width;
      const h = b.height;
      const S = sizeFor(w, h);

      const showHand = pointer.show && !pointer.over && !hovered && !drag;
      const follow = 1 - Math.exp(-dt * 18);
      pointer.hx += (pointer.x - pointer.hx) * follow;
      pointer.hy += (pointer.y - pointer.hy) * follow;
      handPop += ((showHand ? 1 : 0) - handPop) * (1 - Math.exp(-dt * 12));
      const hs = S * 0.42;
      hand.style.width = `${hs}px`;
      hand.style.opacity = handPop.toFixed(3);
      hand.style.transform = `translate3d(${(pointer.hx + 14).toFixed(1)}px, ${(pointer.hy + 14).toFixed(1)}px, 0) rotate(${(Math.sin(now / 600) * 8).toFixed(2)}deg) scale(${(0.6 + 0.4 * handPop).toFixed(3)})`;

      hovered = drag ? drag.s : pointer.show && !pointer.over ? hit(pointer.x, pointer.y) : null;
      el.style.cursor = drag ? 'grabbing' : hovered ? 'grab' : '';

      for (let i = all.length - 1; i >= 0; i--) {
        const s = all[i];
        let x = s.fx * w;
        let y = s.fy * h;
        let rot = s.rot;
        let scale = s.k;
        let alpha = 1;

        const t = (now - s.born) / 1000;
        if (t < 0) {
          s.el.style.opacity = '0';
          continue;
        }
        if (!reduced) {
          if (t < 0.17) {
            const e = (t / 0.17) ** 2;
            scale *= 1.6 - 0.6 * e;
            alpha = Math.min(1, t / 0.05);
            rot += (1 - e) * 16 * s.tumble;
          } else {
            const u = t - 0.17;
            scale *= 1 - 0.13 * Math.exp(-u * 10) * Math.sin(u * 24);
          }
        }

        if (s.off) {
          const u = (now - s.off.at) / 1000;
          const len = Math.hypot(s.d[0], s.d[1]);
          const grow = Math.min(len + dt * S * (5 + u * 14), S * 2.2);
          s.d = [s.off.dir[0] * grow, s.off.dir[1] * grow];
          if (reduced) {
            alpha = Math.max(0, 1 - u / 0.3);
          } else {
            x += s.off.vx * u;
            y += s.off.vy * u + 1100 * u * u;
            rot += s.off.spin * u;
            scale *= 1 + Math.min(u, 0.4) * 0.8;
            alpha = Math.max(0, 1 - Math.max(0, u - 0.4) / 0.5);
          }
          if (alpha <= 0) {
            s.el.remove();
            all.splice(i, 1);
            continue;
          }
        } else if (drag?.s === s) {
          const p = local(s, pointer.x, pointer.y, w, h, S);
          s.d = [drag.d0[0] + p[0] - drag.from[0], drag.d0[1] + p[1] - drag.from[1]];
          s.dv = [0, 0];
          if (Math.hypot(s.d[0], s.d[1]) > S * 1.25) {
            drag = null;
            peelOff(s, pointer.vx, pointer.vy, now);
          }
        } else {
          let aim: P2 = [0, 0];
          if (hovered === s) {
            const p = local(s, pointer.x, pointer.y, w, h, S);
            const ox = p[0] - S / 2;
            const oy = p[1] - S / 2;
            const ol = Math.hypot(ox, oy);
            if (ol > S * 0.1) s.aim = [ox / ol, oy / ol];
            aim = [-s.aim[0] * S * 0.17, -s.aim[1] * S * 0.17];
          }
          for (const k of [0, 1]) {
            s.dv[k] += (-(s.d[k] - aim[k]) * 260 - s.dv[k] * 24) * dt;
            s.d[k] += s.dv[k] * dt;
          }
        }

        s.el.style.width = `${S}px`;
        s.el.style.height = `${S}px`;
        s.el.style.opacity = alpha.toFixed(3);
        s.el.style.transform = `translate3d(${(x - S / 2).toFixed(1)}px, ${(y - S / 2).toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        fold(s, S);
      }
    };

    wake();
    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
      el.removeEventListener('pointermove', wake);
      el.removeEventListener('pointerdown', wake);
      el.removeEventListener('wheel', wake);
      scrollTarget.removeEventListener('scroll', wake);
      removeEventListener('resize', wake);
      io.disconnect();
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onCancel);
      el.removeEventListener('pointerleave', onLeave);
      el.style.cursor = '';
      all.forEach((s) => s.el.remove());
    };
  }, [faces, initial]);

  return (
    <section
      id={id}
      ref={host}
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'visible',
        userSelect: 'none',
        touchAction: 'pan-y',
      }}
    >
      <div
        ref={layer}
        aria-hidden="true"
        style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 1 }}
      />
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          flex: 1,
        }}
      >
        {children}
      </div>
      <img
        ref={ghost}
        alt=""
        aria-hidden="true"
        draggable={false}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          zIndex: 20,
          height: 'auto',
          opacity: 0,
          pointerEvents: 'none',
        }}
      />
    </section>
  );
}
