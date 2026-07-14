"use client";

import { HTMLMotionProps, motion, useInView, useReducedMotion } from "framer-motion";
import { ReactNode, useRef } from "react";

type FadeInProps = Omit<HTMLMotionProps<"div">, "children" | "transition"> & {
  children: ReactNode;
  className?: string;
  delay?: number;
  animateOnMount?: boolean;
};

export default function FadeIn({
  children,
  className = "",
  delay = 0,
  animateOnMount = false,
  ...props
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(ref, {
    once: true,
    amount: 0.18,
  });
  const visibleState = { opacity: 1, y: 0 };
  const shouldShow = prefersReducedMotion || animateOnMount || isInView;

  return (
    <motion.div
      {...props}
      ref={ref}
      initial={prefersReducedMotion ? visibleState : { opacity: 0, y: 40 }}
      animate={shouldShow ? visibleState : { opacity: 0, y: 40 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.75,
        ease: [0.22, 1, 0.36, 1],
        delay: prefersReducedMotion ? 0 : delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
