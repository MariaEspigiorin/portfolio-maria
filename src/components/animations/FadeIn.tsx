"use client";

import { HTMLMotionProps, motion, useInView } from "framer-motion";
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
  const isInView = useInView(ref, {
    once: true,
    amount: 0.18,
  });
  const visibleState = { opacity: 1, y: 0 };
  const shouldShow = animateOnMount || isInView;

  return (
    <motion.div
      {...props}
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={shouldShow ? visibleState : { opacity: 0, y: 60 }}
      transition={{
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
