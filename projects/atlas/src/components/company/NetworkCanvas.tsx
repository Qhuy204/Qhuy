"use client";

import { useEffect, useRef } from "react";

type Point = { bx: number; by: number; ax: number; ay: number; ph: number; sp: number; big: boolean };
type Pulse = { e: number; t: number; v: number; rev: boolean };

function seeded(seed: number) {
  return () => (seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296;
}

const MASK = "radial-gradient(ellipse 58% 52% at 50% 50%, rgba(0,0,0,.22) 0%, rgba(0,0,0,.3) 40%, #000 85%)";

export default function NetworkCanvas({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let points: Point[] = [];
    let edges: [number, number][] = [];
    let pulses: Pulse[] = [];
    let frame = 0;
    let last = 0;
    let running = false;
    const start = performance.now();
    let rand = seeded(7);

    const newPulse = (): Pulse => ({
      e: Math.floor(rand() * edges.length),
      t: 0,
      v: 0.18 + 0.3 * rand(),
      rev: rand() < 0.5,
    });

    const layout = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      rand = seeded(7);

      const cell = width < 640 ? 64 : 88;
      const cols = Math.ceil(width / cell) + 2;
      const rows = Math.ceil(height / cell) + 2;
      points = [];
      for (let y = 0; y < rows; y++)
        for (let x = 0; x < cols; x++)
          points.push({
            bx: (x - 0.5) * cell + (rand() - 0.5) * cell * 0.6,
            by: (y - 0.5) * cell + (rand() - 0.5) * cell * 0.6,
            ax: 3 + 7 * rand(),
            ay: 3 + 7 * rand(),
            ph: rand() * Math.PI * 2,
            sp: 0.12 + 0.22 * rand(),
            big: rand() < 0.1,
          });

      const idx = (x: number, y: number) => y * cols + x;
      edges = [];
      for (let y = 0; y < rows; y++)
        for (let x = 0; x < cols; x++) {
          if (x + 1 < cols && rand() < 0.72) edges.push([idx(x, y), idx(x + 1, y)]);
          if (y + 1 < rows && rand() < 0.72) edges.push([idx(x, y), idx(x, y + 1)]);
          if (x + 1 < cols && y + 1 < rows && rand() < 0.22) edges.push([idx(x, y), idx(x + 1, y + 1)]);
        }
      pulses = Array.from({ length: Math.max(8, Math.round(0.07 * edges.length)) }, () => ({
        ...newPulse(),
        t: rand(),
      }));
    };

    const draw = (now: number) => {
      const time = (now - start) / 1000;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;

      const pos = new Float32Array(points.length * 2);
      points.forEach((p, i) => {
        pos[2 * i] = p.bx + Math.sin(time * p.sp + p.ph) * p.ax;
        pos[2 * i + 1] = p.by + Math.cos(time * p.sp * 0.8 + p.ph) * p.ay;
      });

      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 0.8;
      ctx.strokeStyle = "rgba(139,149,161,0.22)";
      ctx.beginPath();
      for (const [a, b] of edges) {
        ctx.moveTo(pos[2 * a], pos[2 * a + 1]);
        ctx.lineTo(pos[2 * b], pos[2 * b + 1]);
      }
      ctx.stroke();

      ctx.fillStyle = "rgba(139,149,161,0.42)";
      ctx.beginPath();
      points.forEach((p, i) => {
        const r = p.big ? 2.2 : 1.3;
        ctx.moveTo(pos[2 * i] + r, pos[2 * i + 1]);
        ctx.arc(pos[2 * i], pos[2 * i + 1], r, 0, 2 * Math.PI);
      });
      ctx.fill();

      ctx.strokeStyle = "rgba(139,149,161,0.28)";
      ctx.beginPath();
      points.forEach((p, i) => {
        if (!p.big) return;
        ctx.moveTo(pos[2 * i] + 6, pos[2 * i + 1]);
        ctx.arc(pos[2 * i], pos[2 * i + 1], 6, 0, 2 * Math.PI);
      });
      ctx.stroke();

      for (let i = 0; i < pulses.length; i++) {
        const pulse = pulses[i];
        pulse.t += pulse.v * dt;
        if (pulse.t >= 1) {
          pulses[i] = newPulse();
          continue;
        }
        const [e0, e1] = edges[pulse.e] ?? [0, 0];
        const [from, to] = pulse.rev ? [e1, e0] : [e0, e1];
        const x0 = pos[2 * from];
        const y0 = pos[2 * from + 1];
        const x1 = pos[2 * to];
        const y1 = pos[2 * to + 1];
        const fade = Math.sin(pulse.t * Math.PI);
        const hx = x0 + (x1 - x0) * pulse.t;
        const hy = y0 + (y1 - y0) * pulse.t;
        const tail = Math.max(0, pulse.t - 0.22);
        const tx = x0 + (x1 - x0) * tail;
        const ty = y0 + (y1 - y0) * tail;
        const grad = ctx.createLinearGradient(tx, ty, hx, hy);
        grad.addColorStop(0, "rgba(120,131,145,0)");
        grad.addColorStop(1, `rgba(120,131,145,${0.55 * fade})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(hx, hy);
        ctx.stroke();
        ctx.fillStyle = `rgba(110,121,135,${0.7 * fade})`;
        ctx.beginPath();
        ctx.arc(hx, hy, 1.8, 0, 2 * Math.PI);
        ctx.fill();
      }
    };

    const loop = (now: number) => {
      draw(now);
      frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    layout();
    draw(performance.now());
    const ro = new ResizeObserver(() => {
      layout();
      draw(performance.now());
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return stop();
        if (running || reduced) return;
        running = true;
        last = 0;
        frame = requestAnimationFrame(loop);
      },
      { rootMargin: "100px" },
    );
    io.observe(canvas);
    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={`pointer-events-none h-full w-full ${className}`}
      style={{ maskImage: MASK, WebkitMaskImage: MASK }}
    />
  );
}
