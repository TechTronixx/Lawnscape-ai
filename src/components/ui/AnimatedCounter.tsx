// src/components/ui/AnimatedCounter.tsx
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useInView } from "../../hooks/useInView";
import { cn } from "../../lib/utils";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
  infoTooltip?: string;
}

export function AnimatedCounter({
  value,
  suffix = "",
  prefix = "",
  duration = 2000,
  className,
  infoTooltip,
}: AnimatedCounterProps) {
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(() => prefersReducedMotion ? value : 0);
  const [ref, isInView] = useInView<HTMLSpanElement>({ threshold: 0.3, once: true });
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isInView || hasAnimated.current || prefersReducedMotion) return;
    
    hasAnimated.current = true;
    const startTime = performance.now();
    
    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease-out curve: fast start, slow finish
      const easeOut = 1 - Math.pow(1 - progress, 3);
      
      setDisplayValue(Math.floor(easeOut * value));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, value, duration, prefersReducedMotion]);

  // Handle reduced motion - show final value immediately
  const finalDisplayValue = prefersReducedMotion ? value : displayValue;

  return (
    <span ref={ref} className={cn("inline-flex items-center gap-1", className)}>
      <span>
        {prefix}
        {finalDisplayValue}
        {suffix}
      </span>
      {infoTooltip && (
        <span className="group relative">
          <span className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full border border-zinc-500 text-[10px] text-zinc-500 cursor-help">
            ?
          </span>
          <motion.span
            initial={{ opacity: 0, y: 4 }}
            whileHover={{ opacity: 1, y: 0 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-zinc-800 text-white text-xs rounded whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
          >
            {infoTooltip}
          </motion.span>
        </span>
      )}
    </span>
  );
}
