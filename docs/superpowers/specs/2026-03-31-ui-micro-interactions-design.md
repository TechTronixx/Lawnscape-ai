# LawnScape AI - UI Micro-Interactions & Engagement Widgets

**Date:** 2026-03-31  
**Status:** Approved  
**Approach:** Curiosity Breadcrumbs + Contextual Explainers (Hybrid)

## Overview

Enhancement of the LawnScape AI landing page with subtle, refined micro-interactions that:
- Increase scroll depth and exploration
- Boost CTA conversions
- Add polish and delight
- Improve clarity and understanding

The design maintains the existing Italian architectural studio aesthetic (olive green + warm cream palette, Space Grotesk / Satoshi typography) while adding Awwwards-worthy engagement elements.

## Target Sections

1. Hero Section
2. Selected Works / Portfolio
3. Navigation & Scroll Experience
4. CTAs & Buttons
5. Testimonials & Stats

---

## 1. Hero Section

### 1.1 Scroll Invitation Widget

A floating animated element that guides first-time visitors to scroll and explore.

**Behavior:**
- Positioned at bottom center, 48px from viewport edge
- Bouncing animation (2s infinite loop)
- Fades out when user scrolls past 100px
- Static fallback for `prefers-reduced-motion`

**Specifications:**
```css
.scroll-invitation {
  position: absolute;
  bottom: 48px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  animation: bounce 2s infinite ease-in-out;
  transition: opacity 0.3s ease;
}

@keyframes bounce {
  0%, 100% { transform: translateX(-50%) translateY(0); }
  50% { transform: translateX(-50%) translateY(8px); }
}

@media (prefers-reduced-motion: reduce) {
  .scroll-invitation { animation: none; }
}
```

**Elements:**
- Circle (40px) with 2px border in primary color
- Down arrow icon inside
- Text: "Scroll to explore" (JetBrains Mono, uppercase, tracking-widest)

### 1.2 Headline Parallax

Subtle vertical parallax on the main headline for depth.

**Specifications:**
- Parallax factor: 0.3 (moves at 30% of scroll speed)
- Direction: Vertical only
- Implementation: `transform: translateY()` for GPU acceleration
- Disable for `prefers-reduced-motion`

---

## 2. Selected Works / Portfolio

### 2.1 Peek Cards with Insight Reveal

Cards lift on hover and reveal a one-line project insight.

**Hover State:**
```css
.portfolio-card {
  transition: transform 0.3s ease-out, box-shadow 0.3s ease-out;
}

.portfolio-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
}
```

**Insight Element:**
- Position: Below image, above title
- Initial state: `opacity: 0; transform: translateY(5px)`
- Hover state: `opacity: 1; transform: translateY(0)`
- Transition: 200ms ease, 100ms delay after card lift
- Content examples:
  - "Tuscan villa with olive grove integration"
  - "Zen garden with traditional stone elements"
  - "Desert modern with native plantings"

### 2.2 Staggered Scroll Reveal

Cards animate in sequentially when scrolled into view.

**Specifications:**
- Initial state: `opacity: 0; y: 30px`
- Final state: `opacity: 1; y: 0`
- Duration: 600ms ease-out
- Stagger delay: 100ms between cards
- Trigger: `whileInView` with `once: true`

**Framer Motion Implementation:**
```tsx
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};
```

---

## 3. Navigation & Scroll Experience

### 3.1 Section Progress Dots

Fixed position dots indicating current section with hover labels.

**Position:** Fixed, right side of viewport, vertically centered

**Structure:**
```tsx
const SECTIONS = [
  { id: 'hero', label: 'Hero' },
  { id: 'works', label: 'Selected Works' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'styles', label: 'Styles' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact' }
];
```

**Dot Specifications:**
- Size: 8px (inactive), 10px (active)
- Color: `#444` (inactive), `#4a5d23` (active)
- Gap between dots: 12px
- Transition: 200ms ease

**Tooltip on Hover:**
- Position: Left of dot
- Background: `#4a5d23`
- Text: White, 12px
- Border radius: 4px
- Fade in: 150ms

**Active Detection:**
- Use Intersection Observer on each section
- Threshold: 0.5 (50% visible triggers active state)

---

## 4. CTAs & Buttons

### 4.1 Magnetic Glow Effect

Buttons emit a subtle glow that intensifies on hover.

**Specifications:**
```css
.cta-button {
  position: relative;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.cta-button:hover {
  transform: scale(1.02);
  box-shadow: 0 0 30px rgba(74, 93, 35, 0.4);
}

.cta-button:active {
  transform: scale(0.98);
}
```

### 4.2 Contextual Microcopy

Helper text fades in below CTA on hover.

**Specifications:**
- Font: 12px / 0.75rem
- Color: `#4a5d23` (primary)
- Position: 12px below button, centered
- Transition: opacity 200ms ease

**Microcopy Content:**
| Button | Microcopy |
|--------|-----------|
| "Start Creating" (Hero) | "No signup required" |
| "Start Creating" (Hero) | "Free to try" |
| "Start Drafting" (Final CTA) | "Takes 30 seconds" |
| "View All Archive" | "12 projects" |

**Implementation:**
```tsx
<div className="cta-wrapper group">
  <button className="cta-button">Start Creating →</button>
  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-xs text-primary mt-3">
    No signup required
  </span>
</div>
```

---

## 5. Testimonials & Stats

### 5.1 Typewriter Quote Effect

Testimonial text types in character by character on scroll.

**Specifications:**
- Speed: 30ms per character
- Cursor: Blinking pipe, 700ms interval
- Author fade: 500ms delay after text complete
- Trigger: Once, when 50% in viewport

**Implementation Notes:**
- Store full text in state
- Use `useEffect` with `setInterval` to reveal characters
- Clean up interval on unmount
- Respect `prefers-reduced-motion` (show full text immediately)

### 5.2 Animated Counters

Numbers count up from 0 when scrolled into view.

**Stats to Animate:**
| Stat | Value | Info Tooltip |
|------|-------|--------------|
| Close Rate Increase | 40% | "Based on user surveys" |
| Generation Time | 30s | "Average processing time" |
| Projects Created | 500+ | "Since launch" |

**Counter Specifications:**
- Duration: 2 seconds
- Easing: ease-out (fast start, slow finish)
- Trigger: Once, when 30% in viewport

**Info Icon:**
- Size: 14px circle
- Border: 1px solid `#666`
- Content: "?" centered
- Tooltip: Above icon, on hover
- Tooltip background: `#333`

---

## Technical Considerations

### Performance
- All animations use `transform` and `opacity` (GPU accelerated)
- Intersection Observer for scroll triggers (no scroll event listeners)
- Debounce scroll position updates for navigation dots

### Accessibility
- All animations respect `prefers-reduced-motion`
- Focus states maintained on interactive elements
- Tooltips accessible via keyboard (focus triggers)
- ARIA labels for navigation dots

### Dependencies
- Framer Motion (already installed) - animations
- Intersection Observer API (native) - scroll triggers

### File Changes Required
1. `src/App.tsx` - Add scroll invitation, parallax, section IDs
2. `src/components/layout/Navigation.tsx` - Add progress dots component
3. `src/components/ui/ScrollInvitation.tsx` - New component
4. `src/components/ui/ProgressDots.tsx` - New component
5. `src/components/ui/TypewriterText.tsx` - New component
6. `src/components/ui/AnimatedCounter.tsx` - New component
7. `src/components/ui/MagneticButton.tsx` - New component (or enhance existing buttons)

---

## Out of Scope

- Comparison slider enhancements (not selected)
- How It Works section changes (not selected)
- Landscape Style Cards changes (not selected)
- Mobile-specific interactions (follow-up task)

---

## Success Metrics

After implementation, measure:
1. Scroll depth (% of users reaching footer)
2. CTA click-through rate
3. Time on page
4. Generator conversion rate (visitors → uploads)
