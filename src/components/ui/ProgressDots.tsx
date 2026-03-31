// src/components/ui/ProgressDots.tsx
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

interface Section {
  id: string;
  label: string;
}

interface ProgressDotsProps {
  sections: Section[];
  className?: string;
}

export function ProgressDots({ sections, className }: ProgressDotsProps) {
  const [activeSection, setActiveSection] = useState<string>(sections[0]?.id ?? "");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (!element) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(section.id);
          }
        },
        { threshold: 0.5 }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, [sections]);

  const handleClick = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1, duration: 0.5 }}
      className={cn(
        "fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-3",
        className
      )}
    >
      {sections.map((section) => (
        <button
          key={section.id}
          onClick={() => handleClick(section.id)}
          className="group relative flex items-center justify-end focus-visible:outline-none"
          aria-label={`Navigate to ${section.label}`}
          aria-current={activeSection === section.id ? "true" : undefined}
        >
          {/* Tooltip */}
          <span className="absolute right-5 px-2 py-1 bg-primary text-white text-xs rounded opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150 whitespace-nowrap pointer-events-none">
            {section.label}
          </span>
          
          {/* Dot */}
          <motion.span
            className={cn(
              "w-2 h-2 rounded-full transition-all duration-200",
              activeSection === section.id
                ? "bg-primary scale-125"
                : "bg-zinc-400 group-hover:bg-primary/60"
            )}
            layoutId="progress-dot"
          />
        </button>
      ))}
    </motion.div>
  );
}
