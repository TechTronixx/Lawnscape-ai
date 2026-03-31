import { Suspense, lazy } from "react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

// Lazy load the widgets
const LandscapeStyleCards = lazy(() =>
  import("../components/interactive/LandscapeStyleCards").then((m) => ({
    default: m.LandscapeStyleCards,
  }))
);
const EnhancedComparisonSlider = lazy(() =>
  import("../components/interactive/EnhancedComparisonSlider").then((m) => ({
    default: m.EnhancedComparisonSlider,
  }))
);
const StyleFinderQuiz = lazy(() =>
  import("../components/interactive/StyleFinderQuiz").then((m) => ({
    default: m.StyleFinderQuiz,
  }))
);

// Loading fallback
const LoadingSpinner = () => (
  <div className="flex items-center justify-center h-64">
    <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

export function WidgetsDemo() {
  return (
    <div className="min-h-screen w-full bg-[#F4F4F0]">
      {/* Header */}
      <div className="w-full bg-white border-b border-black/5 py-16 px-6">
        <div className="max-w-[1800px] mx-auto text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/10"
          >
            <Icon icon="solar:widget-bold" className="w-5 h-5 text-primary" />
            <span className="text-sm font-mono uppercase tracking-widest text-primary font-medium">
              Interactive Widgets Demo
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-display font-medium text-primary tracking-tight"
          >
            Engagement Widgets
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-zinc-600 font-light max-w-3xl mx-auto leading-relaxed"
          >
            Three interactive experiences designed to convert visitors into users. Built with
            Framer Motion, Iconify Solar icons, and Vercel React best practices.
          </motion.p>

          {/* Widget Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4 pt-8"
          >
            <a
              href="#style-cards"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-primary/20 bg-white hover:bg-primary/5 transition-colors text-sm font-mono text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Icon icon="solar:gallery-bold" className="w-4 h-4" />
              Style Cards
            </a>
            <a
              href="#comparison-slider"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-primary/20 bg-white hover:bg-primary/5 transition-colors text-sm font-mono text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Icon icon="solar:slider-vertical-bold" className="w-4 h-4" />
              Comparison Slider
            </a>
            <a
              href="#style-quiz"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-primary/20 bg-white hover:bg-primary/5 transition-colors text-sm font-mono text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Icon icon="solar:question-circle-bold" className="w-4 h-4" />
              Style Quiz
            </a>
          </motion.div>
        </div>
      </div>

      {/* Widget Showcase */}
      <div className="space-y-0">
        {/* Widget 1: Landscape Style Cards */}
        <section id="style-cards" className="relative">
          <div className="absolute -top-24" /> {/* Anchor offset for sticky nav */}
          <div className="w-full bg-white py-12 px-6 border-b border-black/5">
            <div className="max-w-[1800px] mx-auto">
              <div className="flex items-start gap-6 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Icon icon="solar:gallery-bold" className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-3xl font-display font-medium text-primary mb-2">
                    1. Landscape Style Cards
                  </h2>
                  <p className="text-zinc-600 font-light leading-relaxed max-w-3xl">
                    Interactive style selector with hover animations, selection states, and
                    instant CTA. Encourages users to pick a style before committing to
                    generation.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    <span className="px-3 py-1 text-xs font-mono bg-primary/10 text-primary rounded-full">
                      Framer Motion
                    </span>
                    <span className="px-3 py-1 text-xs font-mono bg-primary/10 text-primary rounded-full">
                      useCallback
                    </span>
                    <span className="px-3 py-1 text-xs font-mono bg-primary/10 text-primary rounded-full">
                      Hover States
                    </span>
                    <span className="px-3 py-1 text-xs font-mono bg-primary/10 text-primary rounded-full">
                      Solar Icons
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Suspense fallback={<LoadingSpinner />}>
            <LandscapeStyleCards
              onStyleSelect={(style) => {
                console.log("Selected style:", style);
                alert(`You selected: ${style.name}\n\nIn production, this would navigate to the generator with pre-selected style.`);
              }}
            />
          </Suspense>
        </section>

        {/* Widget 2: Enhanced Comparison Slider */}
        <section id="comparison-slider" className="relative">
          <div className="absolute -top-24" /> {/* Anchor offset */}
          <div className="w-full bg-white py-12 px-6 border-b border-black/5">
            <div className="max-w-[1800px] mx-auto">
              <div className="flex items-start gap-6 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Icon icon="solar:slider-vertical-bold" className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-3xl font-display font-medium text-primary mb-2">
                    2. Enhanced Comparison Slider
                  </h2>
                  <p className="text-zinc-600 font-light leading-relaxed max-w-3xl">
                    Interactive before/after slider with annotated hotspots. Click info markers
                    to see detailed transformation explanations. Drag the handle to compare.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    <span className="px-3 py-1 text-xs font-mono bg-primary/10 text-primary rounded-full">
                      Touch Support
                    </span>
                    <span className="px-3 py-1 text-xs font-mono bg-primary/10 text-primary rounded-full">
                      Hotspot Annotations
                    </span>
                    <span className="px-3 py-1 text-xs font-mono bg-primary/10 text-primary rounded-full">
                      useEffect Cleanup
                    </span>
                    <span className="px-3 py-1 text-xs font-mono bg-primary/10 text-primary rounded-full">
                      AnimatePresence
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Suspense fallback={<LoadingSpinner />}>
            <EnhancedComparisonSlider
              beforeImage="https://www.bhg.com/thmb/XnofJpnpGWEE8gVua1Dt_h75xv4=/750x0/filters:no_upscale():max_bytes(150000):strip_icc()/BHG-English-Garden-Design-101648946-a0b7597b18154b9b9b8e3c8a7873d50d.jpg"
              afterImage="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1200&auto=format&fit=crop"
              title="AI-Powered Landscape Transformation"
              subtitle="Drag to reveal the architectural vision"
            />
          </Suspense>
        </section>

        {/* Widget 3: Style Finder Quiz */}
        <section id="style-quiz" className="relative">
          <div className="absolute -top-24" /> {/* Anchor offset */}
          <div className="w-full bg-white py-12 px-6 border-b border-black/5">
            <div className="max-w-[1800px] mx-auto">
              <div className="flex items-start gap-6 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Icon icon="solar:question-circle-bold" className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-3xl font-display font-medium text-primary mb-2">
                    3. Style Finder Quiz
                  </h2>
                  <p className="text-zinc-600 font-light leading-relaxed max-w-3xl">
                    5-question personality quiz that reveals the perfect landscape style. Users
                    get personalized results with plant lists, materials, and email capture for
                    style guide download.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    <span className="px-3 py-1 text-xs font-mono bg-primary/10 text-primary rounded-full">
                      Multi-Step Form
                    </span>
                    <span className="px-3 py-1 text-xs font-mono bg-primary/10 text-primary rounded-full">
                      Progress Bar
                    </span>
                    <span className="px-3 py-1 text-xs font-mono bg-primary/10 text-primary rounded-full">
                      Email Capture
                    </span>
                    <span className="px-3 py-1 text-xs font-mono bg-primary/10 text-primary rounded-full">
                      Card Transitions
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Suspense fallback={<LoadingSpinner />}>
            <StyleFinderQuiz />
          </Suspense>
        </section>

        {/* Footer CTA */}
        <div className="w-full bg-primary text-white py-24 px-6">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-display font-medium tracking-tight">
              Ready to Integrate These Widgets?
            </h2>
            <p className="text-white/80 font-light text-lg max-w-2xl mx-auto">
              These engagement-focused components are optimized for performance, accessibility,
              and conversion. Built with your Italian studio aesthetic.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary rounded-full font-display italic text-lg hover:bg-[#F4F4F0] transition-colors shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
              >
                <Icon icon="solar:arrow-up-bold" className="w-5 h-5" />
                Back to Top
              </button>
              <button
                onClick={() => window.location.href = "/"}
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/30 text-white rounded-full font-display hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
              >
                <Icon icon="solar:home-2-bold" className="w-5 h-5" />
                Return Home
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
