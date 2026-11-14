"use client";

import React, { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import styles from "./style.module.scss";

const CustomCursor: React.FC = () => {
  const reduceMotion = useReducedMotion();

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const mainX = useSpring(mouseX, {
    stiffness: 300,
    damping: 30,
  });

  const mainY = useSpring(mouseY, {
    stiffness: 300,
    damping: 30,
  });

  const trail1X = useSpring(mouseX, { stiffness: 150, damping: 25 });
  const trail1Y = useSpring(mouseY, { stiffness: 150, damping: 25 });

  const trail2X = useSpring(mouseX, { stiffness: 80, damping: 22 });
  const trail2Y = useSpring(mouseY, { stiffness: 80, damping: 22 });

  const trail3X = useSpring(mouseX, { stiffness: 45, damping: 20 });
  const trail3Y = useSpring(mouseY, { stiffness: 45, damping: 20 });

  useEffect(() => {
    if (reduceMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove, {
      passive: true,
    });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY, reduceMotion]);

  if (reduceMotion) return null;

  return (
    <div className={styles.cursorContainer} aria-hidden="true">
      <motion.div
        className={`${styles.trail} ${styles.trailThree}`}
        style={{ x: trail3X, y: trail3Y }}
      />

      <motion.div
        className={`${styles.trail} ${styles.trailTwo}`}
        style={{ x: trail2X, y: trail2Y }}
      />

      <motion.div
        className={`${styles.trail} ${styles.trailOne}`}
        style={{ x: trail1X, y: trail1Y }}
      />

      <motion.div
        className={styles.mainCursor}
        style={{ x: mainX, y: mainY }}
      >
        <span className={styles.cursorDot} />
        <span className={styles.cursorRipple} />
      </motion.div>
    </div>
  );
};

export default CustomCursor;