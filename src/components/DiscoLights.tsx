"use client";
import { useEffect, useRef } from "react";

/** Światło kuli dyskotekowej: drobiny światła dryfujące w hero,
 *  przyciągane do kursora/palca. Progressive enhancement:
 *  reduced-motion = brak efektu, pauza poza ekranem i w tle. */
export default function DiscoLights() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const COLORS = ["87,200,232", "168,230,245", "242,84,63", "242,245,247"];
    type Speck = { x: number; y: number; r: number; vx: number; vy: number; c: string; tw: number };
    let specks: Speck[] = [];
    let w = 0, h = 0, raf = 0, running = false, visible = true;
    const pointer = { x: -9999, y: -9999 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = rect.width; h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(90, Math.max(36, Math.round((w * h) / 16000)));
      specks = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: 1 + Math.random() * 2.6,
        vx: (Math.random() - 0.5) * 0.22, vy: -0.08 - Math.random() * 0.25,
        c: COLORS[(Math.random() * COLORS.length) | 0],
        tw: Math.random() * Math.PI * 2,
      }));
    };

    const frame = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const s of specks) {
        const dx = pointer.x - s.x, dy = pointer.y - s.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 32400) { const f = 0.012 / Math.max(1, Math.sqrt(d2) / 60); s.vx += dx * f * 0.01; s.vy += dy * f * 0.01; }
        s.vx *= 0.985; s.vy = s.vy * 0.985 - 0.002;
        s.x += s.vx; s.y += s.vy;
        if (s.y < -6) { s.y = h + 6; s.x = Math.random() * w; }
        if (s.x < -6) s.x = w + 6; if (s.x > w + 6) s.x = -6;
        const a = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t / 700 + s.tw));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.c},${a.toFixed(3)})`;
        ctx.shadowColor = `rgba(${s.c},0.9)`;
        ctx.shadowBlur = 12;
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      if (running) raf = requestAnimationFrame(frame);
    };

    const start = () => { if (!running && visible && !document.hidden) { running = true; raf = requestAnimationFrame(frame); } };
    const stop = () => { running = false; cancelAnimationFrame(raf); };

    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left; pointer.y = e.clientY - rect.top;
    };
    const onLeave = () => { pointer.x = -9999; pointer.y = -9999; };
    const onVis = () => (document.hidden ? stop() : start());

    resize();
    const ro = new ResizeObserver(resize); ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); else stop(); });
    io.observe(canvas);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVis);
    start();
    return () => {
      stop(); ro.disconnect(); io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} className="disco depth-5" data-depth="5" aria-hidden />;
}
