"use client";
import { useEffect, useRef } from "react";

type P = [number, number, number];
const N = 2200;
const rnd = (a: number) => (Math.random() - 0.5) * a;

function make(shape: string): P[] {
  if (shape.startsWith("text:")) {
    const c = document.createElement("canvas"); c.width = c.height = 400;
    const g = c.getContext("2d")!;
    const font = getComputedStyle(document.documentElement).getPropertyValue("--display") || "serif";
    const lines = shape.slice(5).split("|");
    g.font = `90px ${font}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#000";
    lines.forEach((l, i) => g.fillText(l, 200, 200 + (i - (lines.length - 1) / 2) * 110, 390));
    const d = g.getImageData(0, 0, 400, 400).data, pts: P[] = [];
    for (let y = 0; y < 400; y += 3) for (let x = 0; x < 400; x += 3)
      if (d[(y * 400 + x) * 4 + 3] > 128) pts.push([(x - 200) / 170, (y - 200) / 170, rnd(0.12)]);
    return Array.from({ length: N }, (_, i) => pts[Math.floor((i / N) * pts.length)] ?? [0, 0, 0]);
  }
  return Array.from({ length: N }, (_, i): P => {
    const t = Math.random() * Math.PI * 2;
    if (shape === "rings") {
      const s = i % 2 ? 1 : -1;
      return [s * 0.38 + Math.cos(t) * 0.65 + rnd(0.05), Math.sin(t) * 0.65 + rnd(0.05), s * Math.cos(t) * 0.3];
    }
    if (shape === "heart") {
      const k = Math.sqrt(Math.random()) * 0.06;
      return [16 * Math.sin(t) ** 3 * k, -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * k, rnd(0.3)];
    }
    const y = 1 - (2 * i) / N, r = Math.sqrt(1 - y * y), a = i * 2.39996;
    return [Math.cos(a) * r, y, Math.sin(a) * r];
  });
}

export default function Stars({ shape }: { shape: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const target = useRef<P[]>([]);
  const current = useRef(shape);

  useEffect(() => {
    current.current = shape;
    let live = true;
    document.fonts.ready.then(() => { if (live) target.current = make(shape); });
    return () => { live = false; };
  }, [shape]);

  useEffect(() => {
    const cv = ref.current!, g = cv.getContext("2d")!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pos: P[] = Array.from({ length: N }, () => [rnd(6), rnd(6), rnd(6)]);
    let mx = 0, my = 0, burst = 0, id = 0;
    const size = () => { const d = Math.min(devicePixelRatio, 2); cv.width = innerWidth * d; cv.height = innerHeight * d; g.setTransform(d, 0, 0, d, 0, 0); };
    const move = (e: PointerEvent) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; };
    const tap = () => { burst = 1; };
    const draw = (ms: number) => {
    const W = innerWidth, H = innerHeight, R = Math.min(W * 0.36, H * 0.12);
    g.globalCompositeOperation = "destination-out"; g.fillStyle = "rgba(0,0,0,.45)"; g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = "source-over";
      const spin = calm ? 0 : current.current === "sphere" ? ms / 2500 : Math.sin(ms / 1800) * 0.3;
      const ay = spin + mx * 0.8, ax = my * 0.5;
      burst *= 0.94;
      pos.forEach((p, i) => {
        const t = target.current[i];
        if (t) for (let k = 0; k < 3; k++) p[k] += (t[k] * (1 + burst * ((i % 7) / 3)) - p[k]) * (0.03 + (i % 5) * 0.008);
        const x = p[0] * Math.cos(ay) + p[2] * Math.sin(ay), z0 = p[2] * Math.cos(ay) - p[0] * Math.sin(ay);
        const y = p[1] * Math.cos(ax) - z0 * Math.sin(ax), z = p[1] * Math.sin(ax) + z0 * Math.cos(ax);
        const s = 3 / Math.max(0.5, 3 + z), r = s * (i % 11 ? 2 : 3.5);
        g.fillStyle = `hsl(${(i % 3 ? 330 : 32) + Math.sin(ms / 900 + i) * 15} 85% 48%)`;
        g.fillRect(W / 2 + x * R * s, H * 0.49 + y * R * s, r, r);
      });
      id = requestAnimationFrame(draw);
    };
    size(); id = requestAnimationFrame(draw);
    addEventListener("resize", size); addEventListener("pointermove", move); addEventListener("pointerdown", tap);
    return () => { cancelAnimationFrame(id); removeEventListener("resize", size); removeEventListener("pointermove", move); removeEventListener("pointerdown", tap); };
  }, []);

  return <canvas ref={ref} className="stars" aria-hidden />;
}