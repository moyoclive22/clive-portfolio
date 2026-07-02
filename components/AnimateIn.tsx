"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

interface AnimateInProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "article" | "span" | "li";
}

export function AnimateIn({
  children,
  delay = 0,
  className,
  as = "div",
}: AnimateInProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "0px" });
  // Track whether we've mounted so SSR renders content visible
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const MotionTag = motion[as] as React.ElementType;

  return (
    <MotionTag
      ref={ref}
      className={className}
      initial={mounted ? { opacity: 0, y: 12 } : { opacity: 1, y: 0 }}
      animate={!mounted || isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      transition={{
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
        delay,
      }}
    >
      {children}
    </MotionTag>
  );
}
