"use client";

import { motion, useInView } from "framer-motion";
import { ReactNode, useRef } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  animateOnMount?: boolean;
};

export default function Reveal({
  children,
  className = "",
  delay = 0,
  animateOnMount = false,
}: RevealProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, {
    once: true,
    amount: 0.5,
  });
  const visibleState = { y: "0%" };
  const hiddenState = { y: "110%" };
  const shouldShow = animateOnMount || isInView;

  return (
    <span ref={ref} className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={hiddenState}
        animate={shouldShow ? visibleState : hiddenState}
        transition={{
          duration: 0.9,
          ease: [0.22, 1, 0.36, 1],
          delay,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}
