import { useEffect, useRef, useState } from 'react';
import Plate, { type Face } from './Plate';

/** `focus` is the part of the page that is in the middle of the screen when the plate has arrived. */
type Stop = { x: number; y: number; size: number; turn: number; focus: number };

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/**
 * One plate that rolls down its parent, from one `[data-stop]` box to the next, as the page scrolls.
 * It turns edge-on at the stop named `edge`, where the bar draws it from the side.
 */
export default function RollingPlate({ faces, edge, onReach }: {
  faces: Record<string, Face>;
  edge: string;
  onReach: (name: string) => void;
}) {
  const plate = useRef<HTMLDivElement>(null);
  const face = useRef<HTMLDivElement>(null);
  const names = Object.keys(faces);
  const [at, setAt] = useState(names[0]);

  useEffect(() => {
    const page = plate.current!.parentElement!;
    let stops: Stop[] = [];
    let base = 1;
    let frame = 0;

    const draw = () => {
      frame = 0;
      const middle = window.innerHeight / 2 - page.getBoundingClientRect().top;
      const from = Math.max(0, stops.filter((stop) => stop.focus <= middle).length - 1);
      const to = Math.min(from + 1, stops.length - 1);
      const a = stops[from];
      const b = stops[to];
      // It rests at each stop for the first and last fifth of the way.
      const way = to === from ? 0 : clamp(((middle - a.focus) / (b.focus - a.focus) - 0.2) / 0.6);
      const t = way * way * (3 - 2 * way);
      const mix = (start: number, end: number) => start + (end - start) * t;

      const side = names[to] === edge ? clamp(t * 4 - 3) : names[from] === edge ? clamp(1 - t * 4) : 0;
      const scale = mix(a.size, b.size) / base;
      plate.current!.style.transform =
        `translate(${mix(a.x, b.x)}px, ${mix(a.y, b.y)}px) translate(-50%, -50%) scale(${scale * (1 - side * 0.8)}, ${scale})`;
      plate.current!.style.opacity = String(clamp((1 - side) * 5));
      face.current!.style.transform = `rotate(${mix(a.turn, b.turn)}deg)`;
      // A bare plate while it rolls, so the text it passes behind stays readable.
      face.current!.style.setProperty('--dressed', String(clamp(1 - 6 * Math.min(t, 1 - t))));

      setAt(names[t < 0.5 ? from : to]);
      if (t === 0) onReach(names[from]);
      if (t === 1) onReach(names[to]);
    };

    const measure = () => {
      const corner = page.getBoundingClientRect();
      let turn = 0;
      stops = [];
      for (const [index, name] of names.entries()) {
        const target = page.querySelector(`[data-stop="${name}"]`)!;
        const box = target.getBoundingClientRect();
        const section = target.closest('section')!.getBoundingClientRect();
        const y = box.y + box.height / 2 - corner.y;
        // With its section in view, as long as that shows the stop too.
        const reach = window.innerHeight * 0.36;
        const focus = Math.min(y + reach, Math.max(y - reach, section.y + section.height / 2 - corner.y));
        const stop = { x: box.x + box.width / 2 - corner.x, y, size: box.width, turn: 0, focus };
        const last = stops[index - 1];
        if (last) {
          // Whole turns only, so the words end up the right way round.
          const length = Math.hypot(stop.x - last.x, stop.y - last.y);
          turn += Math.sign(stop.x - last.x || 1) * 360 * Math.max(1, Math.round((length * 2) / (Math.PI * (stop.size + last.size))));
        }
        stop.turn = turn + (faces[name].tilt ?? 0);
        stops.push(stop);
      }
      base = Math.max(...stops.map((stop) => stop.size));
      plate.current!.style.width = `${base}px`;
      draw();
    };

    const scroll = () => { frame ||= requestAnimationFrame(draw); };
    const observer = new ResizeObserver(measure);
    observer.observe(page);
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('resize', measure);
    };
    // The stops and their tilt never change after the first render, only what is drawn on the plate.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={plate} className="plate-shadow pointer-events-none absolute left-0 top-0 z-[1] aspect-square rounded-full will-change-transform">
      <div ref={face} className="size-full"><Plate {...faces[at]} /></div>
    </div>
  );
}
