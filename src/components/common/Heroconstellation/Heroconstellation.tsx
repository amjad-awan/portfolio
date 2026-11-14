"use client";

import React, { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/* ==========================================================================
   Hero constellation: drifting nodes that link when they pass each other.
   - Reacts to the cursor: nearby nodes are pushed away, and the cursor links
     to nodes around it in your brand color.
   - A few "hub" nodes are drawn in the brand color.
   - Performance guards: ~30fps cap, pauses when the hero is off-screen or the
     tab is hidden, stops itself if the device can't hold ~20fps, DPR capped at 2.
   - Reduced motion: draws one still frame.

   Usage: put it inside your hero section (which must be `relative`), and give
   the hero's own content `relative z-10`.
   ========================================================================== */

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  bx: number; // base drift velocity the node eases back to
  by: number;
  r: number;
  hub: boolean;
};

// Reads --color-primary and returns "r, g, b". Falls back to a mint green.
const readBrandRgb = (): string => {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue("--color-primary")
    .trim();

  const hex = raw.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hex) {
    let h = hex[1];
    if (h.length === 3) h = h.split("").map((c) => c + c).join("");
    const n = parseInt(h, 16);
    return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
  }

  const nums = raw.match(/\d+(\.\d+)?/g);
  if (raw.startsWith("rgb") && nums && nums.length >= 3) return nums.slice(0, 3).join(", ");

  return "85, 230, 165";
};

const HeroConstellation = ({ className = "" }: { className?: string }) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  // Framer Motion: the field fades out and sinks slightly as the hero scrolls away
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end start"],
  });
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const sink = useTransform(scrollYProgress, [0, 1], [0, 80]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const brand = readBrandRgb();
    const isMobile = window.innerWidth < 768;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    const LINK = isMobile ? 95 : 135; // node-to-node link distance
    const POINTER_LINK = 190; // cursor-to-node link distance
    const REPEL = 150; // cursor push radius
    const MAX_NODES = isMobile ? 45 : 110;
    const DENSITY = isMobile ? 12000 : 14000; // px² per node

    let w = 0;
    let h = 0;
    let particles: Particle[] = [];
    let running = false;
    let visible = true;
    let rafId = 0;
    let last = 0;
    let lastDraw = 0;
    let sampleStart = 0;
    let sampleFrames = 0;
    let perfChecked = false;

    const client = { x: -1, y: -1 };
    const pointer = { x: 0, y: 0, has: false };

    /* ------------------------------- Setup -------------------------------- */

    const build = () => {
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      if (!w || !h) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(MAX_NODES, Math.floor((w * h) / DENSITY));
      particles = Array.from({ length: count }, (_, i) => {
        const angle = Math.random() * Math.PI * 2;
        const speed = 6 + Math.random() * 12; // px per second, slow on purpose
        const bx = Math.cos(angle) * speed;
        const by = Math.sin(angle) * speed;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: bx,
          vy: by,
          bx,
          by,
          r: 0.8 + Math.random() * 1.3,
          hub: i % 9 === 0,
        };
      });
    };

    /* ------------------------------ Simulation ----------------------------- */

    const step = (dt: number) => {
      const R2 = REPEL * REPEL;
      for (const p of particles) {
        if (pointer.has) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < R2 && d2 > 0.01) {
            const d = Math.sqrt(d2);
            const force = (1 - d / REPEL) * 90; // px/s², strongest at the cursor
            p.vx += (dx / d) * force * dt;
            p.vy += (dy / d) * force * dt;
          }
        }

        // Ease back to the node's own slow drift
        const ease = Math.min(1, 1.5 * dt);
        p.vx += (p.bx - p.vx) * ease;
        p.vy += (p.by - p.vy) * ease;

        p.x += p.vx * dt;
        p.y += p.vy * dt;

        // Wrap around the edges
        const m = 20;
        if (p.x < -m) p.x = w + m;
        else if (p.x > w + m) p.x = -m;
        if (p.y < -m) p.y = h + m;
        else if (p.y > h + m) p.y = -m;
      }
    };

    /* -------------------------------- Drawing ------------------------------ */

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      const L2 = LINK * LINK;

      // Node-to-node links (hub links glow in the brand color)
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 >= L2) continue;

          const t = 1 - Math.sqrt(d2) / LINK;
          ctx.strokeStyle =
            a.hub || b.hub
              ? `rgba(${brand}, ${t * 0.5})`
              : `rgba(255, 255, 255, ${t * 0.2})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Cursor-to-node links
      if (pointer.has) {
        for (const p of particles) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d >= POINTER_LINK) continue;
          ctx.strokeStyle = `rgba(${brand}, ${(1 - d / POINTER_LINK) * 0.7})`;
          ctx.beginPath();
          ctx.moveTo(pointer.x, pointer.y);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
        }

        ctx.strokeStyle = `rgba(${brand}, 0.6)`;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 5, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Nodes
      for (const p of particles) {
        ctx.fillStyle = p.hub ? `rgba(${brand}, 0.95)` : "rgba(255, 255, 255, 0.6)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.hub ? p.r * 1.7 : p.r, 0, Math.PI * 2);
        ctx.fill();

        if (p.hub) {
          ctx.strokeStyle = `rgba(${brand}, 0.25)`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 3.4, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    };

    /* --------------------------------- Loop -------------------------------- */

    const syncPointer = () => {
      if (!finePointer || client.x < 0) {
        pointer.has = false;
        return;
      }
      const r = wrap.getBoundingClientRect();
      pointer.x = client.x - r.left;
      pointer.y = client.y - r.top;
      pointer.has =
        pointer.x >= 0 && pointer.y >= 0 && pointer.x <= r.width && pointer.y <= r.height;
    };

    const frame = (t: number) => {
      if (!running) return;
      rafId = requestAnimationFrame(frame);

      if (t - lastDraw < 33) return; // ~30fps cap: the motion is slow enough that you can't tell
      const dt = Math.min((t - (last || t)) / 1000, 0.05);
      last = t;
      lastDraw = t;

      // Performance guard: if the first 4 seconds average under ~20fps, stop and freeze a still frame
      if (!perfChecked) {
        if (!sampleStart) sampleStart = t;
        sampleFrames++;
        if (t - sampleStart > 4000) {
          perfChecked = true;
          if (sampleFrames < 70) {
            stop();
            draw();
            return;
          }
        }
      }

      syncPointer();
      step(dt);
      draw();
    };

    const start = () => {
      if (running || reduce || !visible || document.hidden) return;
      running = true;
      last = 0;
      rafId = requestAnimationFrame(frame);
    };

    function stop() {
      running = false;
      cancelAnimationFrame(rafId);
    }

    /* -------------------------------- Wiring ------------------------------- */

    build();
    draw(); // first frame immediately, which is also the reduced-motion frame

    const onMove = (e: PointerEvent) => {
      client.x = e.clientX;
      client.y = e.clientY;
    };
    const onOut = (e: PointerEvent) => {
      if (!e.relatedTarget) client.x = -1; // cursor left the window
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    if (!reduce && finePointer) {
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerout", onOut);
    }
    document.addEventListener("visibilitychange", onVisibility);

    const resizeObserver = new ResizeObserver(() => {
      build();
      draw();
    });
    resizeObserver.observe(wrap);

    // Only animate while the hero is actually on screen
    const intersection = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      },
      { threshold: 0 }
    );
    intersection.observe(wrap);

    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      intersection.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerout", onOut);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduce]);

  return (
    <motion.div
      ref={wrapRef}
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.8, ease: "easeOut" }}
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        // fades into the page at the bottom of the hero, so there is no hard edge
        WebkitMaskImage: "linear-gradient(to bottom, #000 55%, transparent 100%)",
        maskImage: "linear-gradient(to bottom, #000 55%, transparent 100%)",
      }}
    >
      <motion.div
        style={{ opacity: reduce ? 1 : fade, y: reduce ? 0 : sink }}
        className="h-full w-full"
      >
        <canvas ref={canvasRef} className="h-full w-full" />
      </motion.div>
    </motion.div>
  );
};

export default HeroConstellation;