# UI Micro-Interactions Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add Awwwards-worthy micro-interactions and engagement widgets to the LawnScape AI landing page while maintaining the existing elegant Italian studio aesthetic.

**Architecture:** Create 5 new reusable UI components (ScrollInvitation, ProgressDots, TypewriterText, AnimatedCounter, MagneticButton) and integrate them into the existing App.tsx homepage. All animations use Framer Motion and respect `prefers-reduced-motion`. Components follow existing patterns (TypeScript, cn() utility, motion components).

**Tech Stack:** React 19, Framer Motion 12, Tailwind CSS 4, TypeScript

**Spec:** `docs/superpowers/specs/2026-03-31-ui-micro-interactions-design.md`

---

## File Structure

**New Files:**
- `src/components/ui/ScrollInvitation.tsx` - Hero scroll cue widget
- `src/components/ui/ProgressDots.tsx` - Section navigation dots
- `src/components/ui/TypewriterText.tsx` - Animated text reveal
- `src/components/ui/AnimatedCounter.tsx` - Number counter animation
- `src/components/ui/MagneticButton.tsx` - Enhanced CTA button with glow + microcopy
- `src/hooks/useReducedMotion.ts` - Accessibility hook for motion preference
- `src/hooks/useScrollProgress.ts` - Hook for scroll position tracking
- `src/hooks/useInView.ts` - Hook for viewport intersection detection

**Modified Files:**
- `src/App.tsx` - Integrate new components, add section IDs, update portfolio cards

---

### Task 1: Create useReducedMotion Hook

**Files:**
- Create: `src/hooks/useReducedMotion.ts`

- [ ] **Step 1: Create hooks directory if needed**

Run: `mkdir -p src/hooks` (or verify exists)

- [ ] **Step 2: Create the useReducedMotion hook**

```typescript
// src/hooks/useReducedMotion.ts
import { useState, useEffect } from "react";

export function useReducedMotion(): boolean {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  return prefersReducedMotion;
}
```

- [ ] **Step 3: Run build to verify no TypeScript errors**

Run: `npm run build`
Expected: Build succeeds with no errors

- [ ] **Step 4: Commit**

```bash
git add src/hooks/useReducedMotion.ts
git commit -m "feat: add useReducedMotion hook for accessibility"
```

---

### Task 2: Create useInView Hook

**Files:**
- Create: `src/hooks/useInView.ts`

- [ ] **Step 1: Create the useInView hook**

```typescript
// src/hooks/useInView.ts
import { useState, useEffect, useRef, type RefObject } from "react";

interface UseInViewOptions {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
}

export function useInView<T extends HTMLElement = HTMLDivElement>(
  options: UseInViewOptions = {}
): [RefObject<T | null>, boolean] {
  const { threshold = 0, rootMargin = "0px", once = false } = options;
  const ref = useRef<T | null>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const inView = entry.isIntersecting;
        setIsInView(inView);
        
        if (inView && once) {
          observer.unobserve(element);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return [ref, isInView];
}
```

- [ ] **Step 2: Run build to verify no TypeScript errors**

Run: `npm run build`
Expected: Build succeeds with no errors

- [ ] **Step 3: Commit**

```bash
git add src/hooks/useInView.ts
git commit -m "feat: add useInView hook for viewport intersection detection"
```

---

### Task 3: Create ScrollInvitation Component

**Files:**
- Create: `src/components/ui/ScrollInvitation.tsx`

- [ ] **Step 1: Create the ScrollInvitation component**

```tsx
// src/components/ui/ScrollInvitation.tsx
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { cn } from "../../lib/utils";

interface ScrollInvitationProps {
  className?: string;
  fadeThreshold?: number;
}

export function ScrollInvitation({
  className,
  fadeThreshold = 100,
}: ScrollInvitationProps) {
  const [isVisible, setIsVisible] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY < fadeThreshold);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [fadeThreshold]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ 
        opacity: isVisible ? 1 : 0, 
        y: isVisible ? 0 : 10 
      }}
      transition={{ duration: 0.3 }}
      className={cn(
        "absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20 pointer-events-none",
        className
      )}
    >
      <motion.div
        animate={prefersReducedMotion ? {} : { y: [0, 8, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="w-10 h-10 rounded-full border-2 border-primary flex items-center justify-center"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          className="text-primary"
        >
          <path
            d="M8 3v10M8 13l4-4M8 13l-4-4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>
      <span className="text-xs font-mono uppercase tracking-widest text-zinc-500">
        Scroll to explore
      </span>
    </motion.div>
  );
}
```

- [ ] **Step 2: Run build to verify no TypeScript errors**

Run: `npm run build`
Expected: Build succeeds with no errors

- [ ] **Step 3: Commit**

```bash
git add src/components/ui/ScrollInvitation.tsx
git commit -m "feat: add ScrollInvitation component for hero section"
```

---

### Task 4: Create ProgressDots Component

**Files:**
- Create: `src/components/ui/ProgressDots.tsx`

- [ ] **Step 1: Create the ProgressDots component**

```tsx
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
```

- [ ] **Step 2: Run build to verify no TypeScript errors**

Run: `npm run build`
Expected: Build succeeds with no errors

- [ ] **Step 3: Commit**

```bash
git add src/components/ui/ProgressDots.tsx
git commit -m "feat: add ProgressDots navigation component"
```

---

### Task 5: Create TypewriterText Component

**Files:**
- Create: `src/components/ui/TypewriterText.tsx`

- [ ] **Step 1: Create the TypewriterText component**

```tsx
// src/components/ui/TypewriterText.tsx
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useInView } from "../../hooks/useInView";
import { cn } from "../../lib/utils";

interface TypewriterTextProps {
  text: string;
  className?: string;
  speed?: number;
  delay?: number;
  onComplete?: () => void;
}

export function TypewriterText({
  text,
  className,
  speed = 30,
  delay = 0,
  onComplete,
}: TypewriterTextProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const [ref, isInView] = useInView<HTMLSpanElement>({ threshold: 0.5, once: true });
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isInView) return;
    
    if (prefersReducedMotion) {
      setDisplayedText(text);
      setIsComplete(true);
      onComplete?.();
      return;
    }

    let currentIndex = 0;
    const delayTimeout = setTimeout(() => {
      const interval = setInterval(() => {
        if (currentIndex < text.length) {
          setDisplayedText(text.slice(0, currentIndex + 1));
          currentIndex++;
        } else {
          clearInterval(interval);
          setIsComplete(true);
          onComplete?.();
        }
      }, speed);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(delayTimeout);
  }, [isInView, text, speed, delay, prefersReducedMotion, onComplete]);

  return (
    <span ref={ref} className={cn("inline", className)}>
      {displayedText}
      {!isComplete && isInView && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.7, repeat: Infinity }}
          className="inline-block w-0.5 h-[1em] bg-primary ml-0.5 align-middle"
        />
      )}
    </span>
  );
}
```

- [ ] **Step 2: Run build to verify no TypeScript errors**

Run: `npm run build`
Expected: Build succeeds with no errors

- [ ] **Step 3: Commit**

```bash
git add src/components/ui/TypewriterText.tsx
git commit -m "feat: add TypewriterText component for testimonials"
```

---

### Task 6: Create AnimatedCounter Component

**Files:**
- Create: `src/components/ui/AnimatedCounter.tsx`

- [ ] **Step 1: Create the AnimatedCounter component**

```tsx
// src/components/ui/AnimatedCounter.tsx
import { useState, useEffect } from "react";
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
  const [displayValue, setDisplayValue] = useState(0);
  const [ref, isInView] = useInView<HTMLSpanElement>({ threshold: 0.3, once: true });
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isInView) return;

    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }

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

  return (
    <span ref={ref} className={cn("inline-flex items-center gap-1", className)}>
      <span>
        {prefix}
        {displayValue}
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
```

- [ ] **Step 2: Run build to verify no TypeScript errors**

Run: `npm run build`
Expected: Build succeeds with no errors

- [ ] **Step 3: Commit**

```bash
git add src/components/ui/AnimatedCounter.tsx
git commit -m "feat: add AnimatedCounter component for stats section"
```

---

### Task 7: Create MagneticButton Component

**Files:**
- Create: `src/components/ui/MagneticButton.tsx`

- [ ] **Step 1: Create the MagneticButton component**

```tsx
// src/components/ui/MagneticButton.tsx
import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  microcopy?: string;
  variant?: "primary" | "secondary";
}

export function MagneticButton({
  children,
  onClick,
  className,
  microcopy,
  variant = "primary",
}: MagneticButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  const baseStyles = "relative inline-flex items-center gap-3 font-medium rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";
  
  const variantStyles = {
    primary: "px-8 py-4 md:px-10 md:py-5 bg-zinc-900 text-[#F4F4F0] hover:bg-primary",
    secondary: "px-10 py-5 bg-primary text-white hover:bg-[#3A4A38]",
  };

  return (
    <div className="flex flex-col items-center">
      <motion.button
        onClick={onClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(baseStyles, variantStyles[variant], className)}
        style={{
          boxShadow: isHovered
            ? "0 0 30px rgba(74, 93, 35, 0.4)"
            : "0 10px 30px rgba(0, 0, 0, 0.15)",
        }}
      >
        {children}
      </motion.button>
      
      {microcopy && (
        <motion.span
          initial={{ opacity: 0, y: -4 }}
          animate={{ 
            opacity: isHovered ? 1 : 0, 
            y: isHovered ? 0 : -4 
          }}
          transition={{ duration: 0.2 }}
          className="mt-3 text-xs text-primary font-mono"
        >
          {microcopy}
        </motion.span>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Run build to verify no TypeScript errors**

Run: `npm run build`
Expected: Build succeeds with no errors

- [ ] **Step 3: Commit**

```bash
git add src/components/ui/MagneticButton.tsx
git commit -m "feat: add MagneticButton component with glow and microcopy"
```

---

### Task 8: Add Section IDs to App.tsx

**Files:**
- Modify: `src/App.tsx`

- [ ] **Step 1: Add section IDs for ProgressDots navigation**

Add `id` attributes to the major sections in App.tsx. Find each section and add the corresponding ID:

```tsx
// Hero section (around line 107)
<div id="hero" className="relative min-h-screen flex flex-col justify-center px-6 overflow-hidden">

// Selected Works section (around line 164)
<div id="works" className="w-full bg-linear-to-b from-[#F4F4F0] to-white px-6 py-24 border-b border-primary/10">

// Value Props section (around line 209)
<div id="value-props" className="w-full bg-[#EAEAE5] px-6 py-32">

// Comparison section (around line 231)
<div id="comparison" className="w-full bg-white px-6 py-32">

// How It Works - already has section component

// Styles section (around line 253) - inside LandscapeStyleCards add wrapper
<div id="styles">
  <Suspense fallback={<LoadingSpinner />}>
    <LandscapeStyleCards ... />
  </Suspense>
</div>

// Stats section (around line 264)
<div id="stats" className="w-full bg-primary text-[#F4F4F0] px-6 py-32">

// Testimonials section (around line 289)
<div id="testimonials" className="w-full bg-white px-6 py-24">

// About section already has id="about"
// Services section already has id="services"  
// Contact section already has id="contact"
```

- [ ] **Step 2: Run build to verify no errors**

Run: `npm run build`
Expected: Build succeeds with no errors

- [ ] **Step 3: Commit**

```bash
git add src/App.tsx
git commit -m "feat: add section IDs for progress dots navigation"
```

---

### Task 9: Integrate ScrollInvitation into Hero

**Files:**
- Modify: `src/App.tsx`

- [ ] **Step 1: Import ScrollInvitation**

Add import at top of App.tsx:

```tsx
import { ScrollInvitation } from "./components/ui/ScrollInvitation";
```

- [ ] **Step 2: Add ScrollInvitation to Hero section**

Inside the Hero section, after the CTA button div (around line 159), add:

```tsx
{/* After the flex div with CTA button and description text */}
</motion.div>
</div>

{/* Add ScrollInvitation here, before the closing of the hero container */}
<ScrollInvitation />
</div>
```

The full hero section ending should look like:

```tsx
                    </motion.div>
                  </div>

                  <ScrollInvitation />
                </div>
```

- [ ] **Step 3: Run dev server and visually verify**

Run: `npm run dev`
Expected: See bouncing scroll arrow at bottom of hero section

- [ ] **Step 4: Commit**

```bash
git add src/App.tsx
git commit -m "feat: integrate ScrollInvitation into hero section"
```

---

### Task 10: Integrate ProgressDots into App

**Files:**
- Modify: `src/App.tsx`

- [ ] **Step 1: Import ProgressDots**

Add import at top of App.tsx:

```tsx
import { ProgressDots } from "./components/ui/ProgressDots";
```

- [ ] **Step 2: Define sections array (hoist outside component)**

Add after the existing hoisted data (SELECTED_WORKS, VALUE_PROPS, SERVICES):

```tsx
const PROGRESS_SECTIONS = [
  { id: "hero", label: "Home" },
  { id: "works", label: "Selected Works" },
  { id: "value-props", label: "Why Choose Us" },
  { id: "comparison", label: "Compare" },
  { id: "styles", label: "Styles" },
  { id: "stats", label: "Stats" },
  { id: "testimonials", label: "Testimonials" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
] as const;
```

- [ ] **Step 3: Add ProgressDots after Navigation**

Inside the `view === "home"` block, add ProgressDots after Navigation (line ~100):

```tsx
{view === "home" && (
  <div className="relative flex flex-col w-full">
    <ProgressDots sections={[...PROGRESS_SECTIONS]} />
    {/* Rest of home content */}
```

- [ ] **Step 4: Run dev server and visually verify**

Run: `npm run dev`
Expected: See dots on right side of screen, active dot changes on scroll

- [ ] **Step 5: Commit**

```bash
git add src/App.tsx
git commit -m "feat: integrate ProgressDots section navigation"
```

---

### Task 11: Update Portfolio Cards with Peek Effect and Insights

**Files:**
- Modify: `src/App.tsx`

- [ ] **Step 1: Update SELECTED_WORKS data with insights**

Update the SELECTED_WORKS array to include insight text:

```tsx
const SELECTED_WORKS = [
  {
    title: "Villa Ascenti",
    loc: "Tuscany, Italy",
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop",
    insight: "Tuscan villa with olive grove integration",
  },
  {
    title: "Kyoto Retreat",
    loc: "Kyoto, Japan",
    img: "https://images.squarespace-cdn.com/content/v1/674bbab9cd4a1b3a64fa3678/1733095656226-EEBSK0XK6Z07XNMMQ86B/unsplash-image-jUxMsNZZCJ8.jpg",
    insight: "Zen garden with traditional stone elements",
  },
  {
    title: "Palm Springs Modern",
    loc: "California, USA",
    img: "https://images.ctfassets.net/wlzmdirin2hy/3ty7PtLfNs6wjMaUYUuepw/1d95221979a9500a99fca61209ca3398/LX_LA89_HOM_Brunetz_La_Estrella_Front_1.jpg?w=3840&q=100",
    insight: "Desert modern with native plantings",
  },
] as const;
```

- [ ] **Step 2: Update portfolio card rendering with staggered animation**

Replace the portfolio grid section with animated version:

```tsx
<motion.div 
  className="grid md:grid-cols-3 gap-8"
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, margin: "-100px" }}
  variants={{
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } }
  }}
>
  {SELECTED_WORKS.map((item, i) => (
    <motion.button
      key={i}
      type="button"
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
      }}
      className="group cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-md transition-transform duration-300 hover:-translate-y-2"
      style={{
        transitionProperty: "transform, box-shadow",
      }}
    >
      <div className="aspect-4/5 overflow-hidden rounded-md mb-4 bg-gray-100 relative shadow-lg group-hover:shadow-2xl transition-shadow duration-300">
        <img
          src={item.img}
          alt={item.title}
          width={400}
          height={500}
          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 filter grayscale group-hover:grayscale-0 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
      </div>
      
      {/* Insight reveal */}
      <p className="text-sm text-primary font-medium opacity-0 group-hover:opacity-100 -translate-y-1 group-hover:translate-y-0 transition-all duration-200 mb-2">
        {item.insight} →
      </p>
      
      <h3 className="text-xl font-display text-primary">
        {item.title}
      </h3>
      <p className="text-xs font-mono uppercase text-muted-foreground mt-1">
        {item.loc}
      </p>
    </motion.button>
  ))}
</motion.div>
```

- [ ] **Step 3: Run dev server and visually verify**

Run: `npm run dev`
Expected: Portfolio cards fade in on scroll, lift on hover with insight text appearing

- [ ] **Step 4: Commit**

```bash
git add src/App.tsx
git commit -m "feat: add peek cards with insights and staggered scroll reveal to portfolio"
```

---

### Task 12: Replace Hero CTA with MagneticButton

**Files:**
- Modify: `src/App.tsx`

- [ ] **Step 1: Import MagneticButton**

Add import at top of App.tsx:

```tsx
import { MagneticButton } from "./components/ui/MagneticButton";
```

- [ ] **Step 2: Replace hero CTA button**

Find the hero CTA button (around line 144) and replace:

```tsx
{/* OLD */}
<button
  onClick={() => setView("generator")}
  className="group relative inline-flex items-center gap-4 px-8 py-4 md:px-10 md:py-5 bg-zinc-900 text-[#F4F4F0] overflow-hidden transition-colors hover:bg-primary rounded-full shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
>
  <span className="relative z-10 text-lg font-medium tracking-wide">
    Start Creating
  </span>
  <span className="relative z-10 group-hover:translate-x-1 transition-transform">
    →
  </span>
</button>

{/* NEW */}
<MagneticButton
  onClick={() => setView("generator")}
  variant="primary"
  microcopy="No signup required"
>
  <span className="text-lg font-medium tracking-wide">Start Creating</span>
  <span>→</span>
</MagneticButton>
```

- [ ] **Step 3: Replace final CTA button**

Find the final CTA button (around line 389) and replace:

```tsx
{/* OLD */}
<button
  onClick={() => setView("generator")}
  className="inline-flex items-center gap-3 px-10 py-5 bg-primary text-white font-display italic text-xl rounded-full hover:bg-[#3A4A38] transition-colors shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
>
  Start Drafting
</button>

{/* NEW */}
<MagneticButton
  onClick={() => setView("generator")}
  variant="secondary"
  microcopy="Takes 30 seconds"
>
  <span className="font-display italic text-xl">Start Drafting</span>
</MagneticButton>
```

- [ ] **Step 4: Run dev server and visually verify**

Run: `npm run dev`
Expected: Buttons have glow effect on hover, microcopy fades in below

- [ ] **Step 5: Commit**

```bash
git add src/App.tsx
git commit -m "feat: replace CTAs with MagneticButton including microcopy"
```

---

### Task 13: Add TypewriterText to Testimonials

**Files:**
- Modify: `src/App.tsx`

- [ ] **Step 1: Import TypewriterText**

Add import at top of App.tsx:

```tsx
import { TypewriterText } from "./components/ui/TypewriterText";
```

- [ ] **Step 2: Update testimonials section**

Find the testimonials section (around line 289) and update:

```tsx
{/* Testimonials */}
<div id="testimonials" className="w-full bg-white px-6 py-24">
  <div className="max-w-3xl mx-auto text-center">
    <p className="text-2xl md:text-3xl font-display italic text-zinc-800 leading-relaxed mb-8 text-pretty">
      "<TypewriterText 
        text="Since using Landscape AI, we've increased our close rates by 40%. Clients love seeing the vision immediately."
        speed={25}
      />"
    </p>
    <div className="text-sm font-mono uppercase tracking-widest text-primary">
      — Shamil Hameed, Milan
    </div>
  </div>
</div>
```

- [ ] **Step 3: Run dev server and visually verify**

Run: `npm run dev`
Expected: Quote types in character by character when scrolled into view

- [ ] **Step 4: Commit**

```bash
git add src/App.tsx
git commit -m "feat: add typewriter effect to testimonial quote"
```

---

### Task 14: Add AnimatedCounter to Stats Section

**Files:**
- Modify: `src/App.tsx`

- [ ] **Step 1: Import AnimatedCounter**

Add import at top of App.tsx:

```tsx
import { AnimatedCounter } from "./components/ui/AnimatedCounter";
```

- [ ] **Step 2: Create stats data array (hoist outside component)**

Add after PROGRESS_SECTIONS:

```tsx
const STATS = [
  { value: 40, suffix: "%", label: "Higher Close Rate", tooltip: "Based on user surveys" },
  { value: 30, suffix: "s", label: "Generation Time", tooltip: "Average processing time" },
  { value: 500, suffix: "+", label: "Projects Created", tooltip: "Since launch" },
] as const;
```

- [ ] **Step 3: Update the stats section with AnimatedCounters**

Find the "Comparison Stats" section (around line 264) and update:

```tsx
{/* Comparison Stats */}
<div id="stats" className="w-full bg-primary text-[#F4F4F0] px-6 py-32">
  <div className="max-w-[1800px] mx-auto">
    <h2 className="text-5xl font-display text-center mb-16 leading-tight text-pretty tracking-tight">
      Faster Than CAD.
      <br />
      Cheaper Than Outsourcing.
      <br />
      Better Than Sketches.
    </h2>
    
    <div className="grid md:grid-cols-3 gap-12 text-center mt-16">
      {STATS.map((stat, i) => (
        <div key={i} className="space-y-2">
          <div className="text-5xl md:text-6xl font-display font-medium">
            <AnimatedCounter
              value={stat.value}
              suffix={stat.suffix}
              infoTooltip={stat.tooltip}
              className="justify-center"
            />
          </div>
          <p className="text-lg text-[#F4F4F0]/80">{stat.label}</p>
        </div>
      ))}
    </div>
  </div>
</div>
```

- [ ] **Step 4: Run dev server and visually verify**

Run: `npm run dev`
Expected: Numbers count up when stats section scrolls into view, info icons show tooltips

- [ ] **Step 5: Commit**

```bash
git add src/App.tsx
git commit -m "feat: add animated counters to stats section"
```

---

### Task 15: Add Parallax Effect to Hero Headline

**Files:**
- Modify: `src/App.tsx`

- [ ] **Step 1: Import useScroll and useTransform from framer-motion**

Update the framer-motion import:

```tsx
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
```

- [ ] **Step 2: Add parallax logic inside the App component**

Inside the App function, before the return statement, add:

```tsx
const { scrollY } = useScroll();
const heroParallaxY = useTransform(scrollY, [0, 500], [0, 150]);
```

- [ ] **Step 3: Apply parallax to hero headline**

Wrap the headline h1 element with a motion.div that uses the parallax transform. Find the h1 (around line 131) and update:

```tsx
<motion.h1
  style={{ y: heroParallaxY }}
  className="font-display font-medium leading-[0.9] tracking-tight mb-8 md:mb-12 text-zinc-900 max-w-5xl text-pretty"
  // ... rest of styles
>
```

Note: The existing `<h1>` becomes `<motion.h1>` with the added `style={{ y: heroParallaxY }}` prop.

- [ ] **Step 4: Run dev server and visually verify**

Run: `npm run dev`
Expected: Headline moves up slightly as you scroll down (subtle parallax)

- [ ] **Step 5: Commit**

```bash
git add src/App.tsx
git commit -m "feat: add parallax effect to hero headline"
```

---

### Task 16: Final Build and Lint Check

**Files:**
- All modified files

- [ ] **Step 1: Run full build**

Run: `npm run build`
Expected: Build succeeds with no errors

- [ ] **Step 2: Run lint**

Run: `npm run lint`
Expected: No lint errors (warnings acceptable)

- [ ] **Step 3: Test in browser**

Run: `npm run dev`

Verify all features:
- [ ] Hero: Scroll invitation bounces, fades on scroll
- [ ] Hero: Headline has subtle parallax
- [ ] Hero: CTA has glow effect and microcopy
- [ ] Portfolio: Cards stagger in on scroll
- [ ] Portfolio: Cards lift on hover with insight reveal
- [ ] Navigation: Progress dots visible on right side (desktop)
- [ ] Navigation: Dots show labels on hover
- [ ] Navigation: Active dot changes on scroll
- [ ] Stats: Numbers count up when in view
- [ ] Stats: Info icons show tooltips
- [ ] Testimonials: Quote types in character by character
- [ ] Final CTA: Has glow effect and microcopy
- [ ] Reduced motion: All animations respect prefers-reduced-motion

- [ ] **Step 4: Final commit**

```bash
git add -A
git commit -m "feat: complete UI micro-interactions implementation

- Add ScrollInvitation with bounce animation
- Add ProgressDots section navigation
- Add TypewriterText for testimonials
- Add AnimatedCounter for stats
- Add MagneticButton with glow and microcopy
- Add portfolio peek cards with insights
- Add hero headline parallax
- All animations respect prefers-reduced-motion"
```

---

### Task 17: Cleanup Brainstorm Files

**Files:**
- Delete: `brainstorm-session.html`
- Delete: `brainstorm-approaches.html`
- Delete: `brainstorm-detailed-spec.html`

- [ ] **Step 1: Remove temporary brainstorm HTML files**

```bash
rm brainstorm-session.html brainstorm-approaches.html brainstorm-detailed-spec.html
```

- [ ] **Step 2: Commit cleanup**

```bash
git add -A
git commit -m "chore: remove temporary brainstorm files"
```

---

## Summary

**Total Tasks:** 17
**New Components:** 5 (ScrollInvitation, ProgressDots, TypewriterText, AnimatedCounter, MagneticButton)
**New Hooks:** 2 (useReducedMotion, useInView)
**Modified Files:** 1 (App.tsx)

**Verification:** Run `npm run dev` and test all interactions listed in Task 16.
