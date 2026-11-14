"use client";

import React, { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

/* --------------------------------------------------------------------------
   Tuning knobs. Everything subtle on purpose: a portfolio background should
   add depth, not compete with your work.
   -------------------------------------------------------------------------- */

const GRID_SIZE = 64; // px
const GRID_LINE = "rgba(255,255,255,0.045)";
const GLOW = "var(--color-primary)"; // your brand color
const SOFT = "rgba(255,255,255,0.9)"; // a neutral glow for depth

type OrbProps = {
  size: number;
  className: string;
  opacity: number;
  color: string;
  duration: number;
  path: { x: number[]; y: number[]; scale: number[] };
  parallaxY?: MotionValue<number>;
  animated: boolean;
};

// Each orb = outer wrapper (scroll parallax) + inner element (looping drift).
// Radial gradients instead of CSS blur filters, which are much cheaper to render.
const Orb = ({
  size,
  className,
  opacity,
  color,
  duration,
  path,
  parallaxY,
  animated,
}: OrbProps) => (
  <motion.div style={{ y: parallaxY }} className={`absolute ${className}`}>
    <motion.div
      animate={animated ? path : undefined}
      transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
      style={{
        width: size,
        height: size,
        opacity,
        background: `radial-gradient(circle at center, ${color} 0%, transparent 65%)`,
      }}
      className="rounded-full will-change-transform"
    />
  </motion.div>
);

const AnimatedBackground = () => {
  const reduce = useReducedMotion();
  const animated = !reduce;

  /* ----------------------------- Scroll links ----------------------------- */
  const { scrollY, scrollYProgress } = useScroll();

  // The glows drift at different speeds as you scroll, which gives the page depth.
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -260]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -120]);

  // Grid slides slowly upward. The modulo makes the loop seamless (pattern repeats every GRID_SIZE).
  const gridY = useTransform(scrollY, (v) => -((v * 0.15) % GRID_SIZE));

  /* ---------------------------- Cursor spotlight --------------------------- */
  const mx = useMotionValue(-1000);
  const my = useMotionValue(-1000);
  const sx = useSpring(mx, { stiffness: 120, damping: 22, mass: 0.5 });
  const sy = useSpring(my, { stiffness: 120, damping: 22, mass: 0.5 });

  useEffect(() => {
    if (reduce) return;
    // Only for devices with a real mouse. No spotlight on phones or tablets.
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;

    let first = true;
    const onMove = (e: PointerEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      if (first) {
        // Skip the spring's long travel from off-screen on the first move
        sx.jump(e.clientX);
        sy.jump(e.clientY);
        first = false;
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, mx, my, sx, sy]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* 1. Drifting glows */}
      <Orb
        size={720}
        className="left-[-12%] top-[-12%]"
        opacity={0.13}
        color={GLOW}
        duration={28}
        path={{ x: [0, 120, -40, 0], y: [0, 80, 160, 0], scale: [1, 1.15, 0.95, 1] }}
        parallaxY={reduce ? undefined : y1}
        animated={animated}
      />
      <Orb
        size={620}
        className="right-[-16%] top-[35%]"
        opacity={0.09}
        color={SOFT}
        duration={34}
        path={{ x: [0, -140, 60, 0], y: [0, -100, 60, 0], scale: [1, 0.92, 1.12, 1] }}
        parallaxY={reduce ? undefined : y2}
        animated={animated}
      />
      <Orb
        size={680}
        className="bottom-[-22%] left-[18%] hidden md:block"
        opacity={0.1}
        color={GLOW}
        duration={40}
        path={{ x: [0, 100, -80, 0], y: [0, -60, 40, 0], scale: [1, 1.1, 0.96, 1] }}
        parallaxY={reduce ? undefined : y3}
        animated={animated}
      />

      {/* 2. Blueprint grid that fades out toward the edges */}
      <div
        className="absolute inset-0"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 35%, #000 20%, transparent 80%)",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 35%, #000 20%, transparent 80%)",
        }}
      >
        <motion.div
          style={{
            y: reduce ? 0 : gridY,
            backgroundImage: `linear-gradient(to right, ${GRID_LINE} 1px, transparent 1px), linear-gradient(to bottom, ${GRID_LINE} 1px, transparent 1px)`,
            backgroundSize: `${GRID_SIZE}px ${GRID_SIZE}px`,
          }}
          className="absolute inset-x-0"
          // extra height so the sliding grid never shows an empty edge
          {...{ "data-grid": "" }}
        >
          <div style={{ height: `calc(100vh + ${GRID_SIZE * 2}px)`, marginTop: -GRID_SIZE }} />
        </motion.div>
      </div>

      {/* 3. Cursor spotlight (desktop mouse only) */}
      {!reduce && (
        <motion.div
          style={{
            x: sx,
            y: sy,
            width: 520,
            height: 520,
            marginLeft: -260,
            marginTop: -260,
            opacity: 0.08,
            background: `radial-gradient(circle at center, ${GLOW} 0%, transparent 60%)`,
          }}
          className="absolute left-0 top-0 rounded-full will-change-transform"
        />
      )}
    </div>
  );
};

export default AnimatedBackground;