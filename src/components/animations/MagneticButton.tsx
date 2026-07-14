"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ReactNode, MouseEvent, useEffect, useState } from "react";

type MagneticButtonProps = {
  children: ReactNode;
  className?: string;
};

export default function MagneticButton({
  children,
  className = "",
}: MagneticButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const [supportsHover, setSupportsHover] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const smoothX = useSpring(x, {
    stiffness: 180,
    damping: 18,
  });

  const smoothY = useSpring(y, {
    stiffness: 180,
    damping: 18,
  });

  useEffect(() => {
    const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updateHover = () => setSupportsHover(hoverQuery.matches);

    updateHover();
    hoverQuery.addEventListener("change", updateHover);

    return () => {
      hoverQuery.removeEventListener("change", updateHover);
    };
  }, []);

  if (!supportsHover || prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();

    const distanceX = event.clientX - rect.left - rect.width / 2;
    const distanceY = event.clientY - rect.top - rect.height / 2;

    x.set(distanceX * 0.25);
    y.set(distanceY * 0.25);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      style={{ x: smoothX, y: smoothY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.div>
  );
}
