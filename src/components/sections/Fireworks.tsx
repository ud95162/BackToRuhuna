"use client";

import { useEffect, useRef } from "react";

/**
 * Canvas fireworks for the launch screen. Shells are scattered as 3D spheres and
 * slowed by air and pulled by gravity; sparks start white-hot, take their colour,
 * then die down to embers.
 */

type Kind = "peony" | "willow" | "crackle" | "ring";
type Rocket = { x: number; y: number; vx: number; vy: number; fuse: number; kind: Kind; hue: number };
type Spark = {
  x: number; y: number; vx: number; vy: number;
  age: number; life: number; hue: number; sat: number;
  size: number; drag: number; gravity: number; crackle: boolean; flash: boolean;
};

const between = (a: number, b: number) => a + Math.random() * (b - a);
// Gold, amber, crimson, rose, and a champagne white.
const hues = [42, 30, 352, 335, 48];

// [time ms, left 0..1, top 0..1, kind, hue]: single shells, then a finale.
const show: [number, number, number, Kind, number][] = [
  [0, 0.22, 0.27, "peony", 42], [400, 0.79, 0.22, "peony", 352], [1100, 0.5, 0.15, "willow", 40],
  [1800, 0.13, 0.4, "crackle", 30], [2100, 0.87, 0.37, "ring", 335], [2700, 0.34, 0.18, "peony", 335],
  [3200, 0.69, 0.17, "crackle", 42], [3900, 0.17, 0.22, "willow", 42], [4300, 0.83, 0.28, "peony", 30],
  [4900, 0.5, 0.14, "crackle", 48], [5500, 0.26, 0.3, "peony", 352], [5600, 0.74, 0.3, "peony", 42],
  [5950, 0.5, 0.17, "ring", 48], [6200, 0.11, 0.19, "willow", 42], [6250, 0.89, 0.19, "willow", 42],
  [6600, 0.37, 0.13, "crackle", 335], [6700, 0.63, 0.13, "crackle", 30],
];

/** When each shell bursts, in ms from the start (launch time plus the climb), for the sound. */
export const burstTimes = show.map(([time]) => time + 530);

export function Fireworks({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let width = 0;
    let height = 0;
    let scale = 1;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      scale = Math.min(Math.max(Math.min(width, height) / 850, 0.6), 1.5);
    };
    resize();
    window.addEventListener("resize", resize);

    // Soft glows are drawn once per colour and reused for every spark.
    const glows = new Map<number, HTMLCanvasElement>();
    const glow = (hue: number) => {
      let g = glows.get(hue);
      if (g) return g;
      g = document.createElement("canvas");
      g.width = g.height = 64;
      const c = g.getContext("2d")!;
      const fill = c.createRadialGradient(32, 32, 0, 32, 32, 32);
      fill.addColorStop(0, `hsla(${hue},100%,85%,1)`);
      fill.addColorStop(0.18, `hsla(${hue},100%,62%,0.55)`);
      fill.addColorStop(1, `hsla(${hue},100%,50%,0)`);
      c.fillStyle = fill;
      c.fillRect(0, 0, 64, 64);
      glows.set(hue, g);
      return g;
    };

    const rockets: Rocket[] = [];
    const sparks: Spark[] = [];
    let next = 0;
    let start = 0;
    let last = 0;
    let frame = 0;

    const add = (spark: Partial<Spark> & Pick<Spark, "x" | "y" | "vx" | "vy" | "life" | "hue">) =>
      sparks.push({ age: 0, sat: 100, size: 2, drag: 0.955, gravity: 0.05, crackle: false, flash: false, ...spark });

    const burst = (x: number, y: number, kind: Kind, hue: number) => {
      const power = 10 * scale;
      const count = Math.round((kind === "ring" ? 90 : kind === "willow" ? 170 : 240) * Math.max(Math.min(scale, 1), 0.7));
      const tilt = between(-0.9, 0.9);
      for (let i = 0; i < count; i++) {
        // Even directions over a sphere, seen from the front.
        const z = between(-1, 1);
        const a = kind === "ring" ? (i / count) * Math.PI * 2 : between(0, Math.PI * 2);
        const flat = kind === "ring" ? 1 : Math.sqrt(1 - z * z);
        const speed = power * between(0.86, 1.04) * (kind === "willow" ? 0.78 : 1);
        const dx = Math.cos(a) * flat;
        const dy = Math.sin(a) * flat * (kind === "ring" ? 0.45 : 1);
        add({
          x, y,
          vx: (dx * Math.cos(tilt) - dy * Math.sin(tilt)) * speed,
          vy: (dx * Math.sin(tilt) + dy * Math.cos(tilt)) * speed,
          life: kind === "willow" ? between(100, 150) : between(55, 85),
          hue: kind === "willow" ? 40 : hue,
          size: between(1.2, 2.2),
          drag: kind === "willow" ? 0.965 : 0.952,
          gravity: kind === "willow" ? 0.06 : 0.045,
          crackle: kind === "crackle" && i % 3 === 0,
        });
      }
      // Bright inner heart in a second colour.
      if (kind === "peony") {
        const inner = hues[(hues.indexOf(hue) + 2) % hues.length];
        for (let i = 0; i < 60; i++) {
          const a = between(0, Math.PI * 2);
          const speed = power * 0.45 * between(0.7, 1);
          add({ x, y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed, life: between(40, 60), hue: inner, size: 1.6 });
        }
      }
      // The sky lights up around the shell.
      const reach = 260 * scale;
      const light = ctx.createRadialGradient(x, y, 0, x, y, reach);
      light.addColorStop(0, `hsla(${hue},100%,90%,0.9)`);
      light.addColorStop(0.12, `hsla(${hue},100%,65%,0.35)`);
      light.addColorStop(1, `hsla(${hue},100%,50%,0)`);
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = 1;
      ctx.fillStyle = light;
      ctx.fillRect(x - reach, y - reach, reach * 2, reach * 2);
    };

    const tick = (now: number) => {
      if (!start) start = last = now;
      const elapsed = now - start;
      const k = Math.min((now - last) / 16.67, 3); // frames at 60fps since the last tick
      last = now;

      while (next < show.length && elapsed >= show[next][0]) {
        const [, left, top, kind, hue] = show[next++];
        const fuse = 32; // frames from launch to burst
        const from = left * width + between(-60, 60);
        rockets.push({ x: from, y: height, vx: (left * width - from) / fuse, vy: -(height * (1 - top)) / fuse, fuse, kind, hue });
      }

      // Fade the last frame, which leaves trails on a transparent canvas.
      ctx.globalCompositeOperation = "destination-out";
      ctx.globalAlpha = 1;
      ctx.fillStyle = `rgba(0,0,0,${Math.min(0.17 * k, 1)})`;
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.x += r.vx * k;
        r.y += r.vy * k;
        r.fuse -= k;
        for (let j = 0; j < 3; j++) {
          add({ x: r.x, y: r.y + j * 5, vx: between(-0.5, 0.5), vy: between(0.4, 2), life: between(12, 26), hue: 36, size: 1 });
        }
        ctx.globalAlpha = 1;
        ctx.drawImage(glow(44), r.x - 9, r.y - 9, 18, 18);
        if (r.fuse <= 0) {
          rockets.splice(i, 1);
          burst(r.x, r.y, r.kind, r.hue);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        const drag = Math.pow(s.drag, k);
        const px = s.x;
        const py = s.y;
        s.vx *= drag;
        s.vy = s.vy * drag + s.gravity * scale * k;
        s.x += s.vx * k;
        s.y += s.vy * k;
        s.age += k;
        const t = s.age / s.life;
        if (t >= 1) {
          sparks.splice(i, 1);
          if (s.crackle) {
            for (let j = 0; j < 4; j++) {
              add({ x: s.x, y: s.y, vx: between(-2.2, 2.2), vy: between(-2.2, 2.2), life: between(8, 22), hue: 48, sat: 40, size: 1.1, flash: true });
            }
          }
          continue;
        }
        const hot = t < 0.14;
        const ember = t > 0.72;
        const flicker = (s.flash || ember) && Math.random() < 0.45 ? 0.15 : 1;
        const alpha = Math.min((1 - t) * 1.8, 1) * flicker;
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = `hsl(${ember ? 26 : s.hue},${s.sat}%,${hot ? 90 : ember ? 52 : 66}%)`;
        ctx.lineWidth = s.size;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
        const halo = s.size * 6;
        ctx.globalAlpha = alpha * 0.55;
        ctx.drawImage(glow(ember ? 26 : s.hue), s.x - halo / 2, s.y - halo / 2, halo, halo);
      }

      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
