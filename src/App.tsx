import { useState, lazy, Suspense } from "react";
import { Shell } from "./components/layout/Shell";
import { Navigation } from "./components/layout/Navigation";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { SmoothScroll } from "./components/ui/SmoothScroll";
import { TextReveal } from "./components/ui/TextReveal";
import { ScrollInvitation } from "./components/ui/ScrollInvitation";
import { ProgressDots } from "./components/ui/ProgressDots";
import { MagneticButton } from "./components/ui/MagneticButton";
import { TypewriterText } from "./components/ui/TypewriterText";
import { AnimatedCounter } from "./components/ui/AnimatedCounter";

// Lazy load heavy components (bundle-dynamic-imports)
const Generator = lazy(() =>
  import("./views/Generator").then((m) => ({ default: m.Generator }))
);
const ComparisonSlider = lazy(() =>
  import("./components/ui/ComparisonSlider").then((m) => ({
    default: m.ComparisonSlider,
  }))
);
const HowItWorks = lazy(() =>
  import("./components/sections/HowItWorks").then((m) => ({
    default: m.HowItWorks,
  }))
);
const LandscapeStyleCards = lazy(() =>
  import("./components/interactive/LandscapeStyleCards").then((m) => ({
    default: m.LandscapeStyleCards,
  }))
);
const WidgetsDemo = lazy(() =>
  import("./views/WidgetsDemo").then((m) => ({
    default: m.WidgetsDemo,
  }))
);

// Hoisted static data (rendering-hoist-jsx)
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

const VALUE_PROPS = [
  {
    title: "Clarity for Clients",
    description: "Replace 2D confusion with immersive reality.",
  },
  {
    title: "Streamlined Approvals",
    description: "Reduce revision cycles by getting alignment instantly.",
  },
  {
    title: "Winning Confidence",
    description:
      "Present with the authority of a dedicated visualization team.",
  },
] as const;

const SERVICES = [
  "Residential Planning",
  "Commercial Landscapes",
  "Urban integration",
  "Botanical Curation",
] as const;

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

const STATS = [
  { value: 40, suffix: "%", label: "Higher Close Rate", tooltip: "Based on user surveys" },
  { value: 30, suffix: "s", label: "Generation Time", tooltip: "Average processing time" },
  { value: 500, suffix: "+", label: "Projects Created", tooltip: "Since launch" },
] as const;

// Loading fallback component
const LoadingSpinner = () => (
  <div className="flex items-center justify-center h-64">
    <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

function App() {
  const [view, setView] = useState<"home" | "generator" | "demo">(() => {
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    if (
      hash === "#demo" ||
      hash === "#style-cards" ||
      hash === "#comparison-slider" ||
      hash === "#style-quiz"
    ) {
      return "demo";
    }
    return "home";
  });

  // Parallax effect for hero headline
  const { scrollY } = useScroll();
  const heroParallaxY = useTransform(scrollY, [0, 500], [0, 150]);

  return (
    <SmoothScroll>
      <Shell>
        <div className="vignette" />
        <Navigation onNavigate={setView} />

        <main className="flex-1 flex flex-col min-h-screen pt-0">
          <AnimatePresence mode="wait">
            {view === "home" && (
              <div className="relative flex flex-col w-full">
                <ProgressDots sections={[...PROGRESS_SECTIONS]} />
                {/* Hero */}
                <div id="hero" className="relative min-h-screen flex flex-col justify-center px-6 overflow-hidden">
                  <div className="absolute inset-0 z-0 pointer-events-none">
                    <div className="absolute inset-0 bg-linear-to-b from-[#F4F4F0]/10 via-[#F4F4F0]/40 to-[#F4F4F0] z-10" />

                    <video
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover opacity-100 motion-reduce:hidden"
                    >
                      <source src="/Land_View-Hero.mp4" type="video/mp4" />
                    </video>
                  </div>

                  <div className="max-w-[1800px] mx-auto w-full relative z-20 pt-32 pb-24 px-6 md:px-12 min-h-[90vh] flex flex-col justify-center">
                    <motion.div
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                      className="relative"
                    >
                      <div className="w-16 h-px bg-zinc-900 mb-8 md:mb-12"></div>

                      <motion.h1
                        style={{ y: heroParallaxY }}
                        className="font-display font-medium leading-[0.9] tracking-tight mb-8 md:mb-12 text-zinc-900 max-w-5xl text-pretty"
                      >
                        <span style={{ fontSize: "clamp(3rem, 7vw, 7rem)" }}>
                          <TextReveal>The New Standard for</TextReveal>
                          <span className="block text-primary opacity-90">
                            <TextReveal delay={0.1}>
                              Landscape Visualization.
                            </TextReveal>
                          </span>
                        </span>
                      </motion.h1>

                      <div className="flex flex-col md:flex-row gap-8 items-start md:items-center relative z-30">
                        <MagneticButton
                          onClick={() => setView("generator")}
                          variant="primary"
                          microcopy="No signup required"
                        >
                          <span className="text-lg font-medium tracking-wide">Start Creating</span>
                          <span>→</span>
                        </MagneticButton>
                        <p className="text-zinc-600 font-body text-sm max-w-xs leading-relaxed border-l border-zinc-300 pl-4">
                          The intelligent visualization tool for the modern
                          architectural studio.
                        </p>
                      </div>
                    </motion.div>
                  </div>

                  <ScrollInvitation />
                </div>

                {/* Selected Works */}
                <div id="works" className="w-full bg-linear-to-b from-[#F4F4F0] to-white px-6 py-24 border-b border-primary/10">
                  <div className="max-w-[1800px] mx-auto">
                    <div className="flex justify-between items-end mb-12">
                      <h2 className="text-4xl font-display font-medium text-primary text-pretty tracking-tight">
                        Selected Works
                      </h2>
                      <button
                        type="button"
                        className="hidden md:block text-sm font-mono uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded"
                      >
                        View All Archive
                      </button>
                    </div>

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
                  </div>
                </div>

                {/* Value Props */}
                <div id="value-props" className="w-full bg-[#EAEAE5] px-6 py-32">
                  <div className="max-w-[1800px] mx-auto">
                    <h2 className="text-4xl md:text-5xl font-display font-medium text-center mb-24 text-primary text-pretty tracking-tight">
                      Elevate Your Proposals with Clear Visualization.
                    </h2>
                    <div className="grid md:grid-cols-3 gap-12 text-center">
                      {VALUE_PROPS.map((benefit, i) => (
                        <div key={i} className="space-y-4">
                          <div className="w-full h-px bg-primary/20 mb-8" />
                          <h3 className="text-2xl font-body text-zinc-800">
                            {benefit.title}
                          </h3>
                          <p className="text-muted font-light">
                            {benefit.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Comparison Demo */}
                <div id="comparison" className="w-full bg-white px-6 py-32">
                  <div className="max-w-[1200px] mx-auto text-center space-y-12">
                    <h2 className="text-3xl font-display italic text-primary text-pretty">
                      "Drag the Slider to See the Transformation"
                    </h2>
                    <div className="aspect-video">
                      <Suspense fallback={<LoadingSpinner />}>
                        <ComparisonSlider
                          beforeImage="https://www.bhg.com/thmb/XnofJpnpGWEE8gVua1Dt_h75xv4=/750x0/filters:no_upscale():max_bytes(150000):strip_icc()/BHG-English-Garden-Design-101648946-a0b7597b18154b9b9b8e3c8a7873d50d.jpg"
                          afterImage="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1200&auto=format&fit=crop"
                        />
                      </Suspense>
                    </div>
                  </div>
                </div>

                {/* How it Works */}
                <Suspense fallback={<LoadingSpinner />}>
                  <HowItWorks />
                </Suspense>

                {/* Landscape Style Cards - Interactive Widget */}
                <div id="styles">
                  <Suspense fallback={<LoadingSpinner />}>
                    <LandscapeStyleCards
                    onStyleSelect={(style) => {
                      console.log("Selected style:", style);
                      // Navigate to generator with selected style
                      setView("generator");
                    }}
                  />
                  </Suspense>
                </div>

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

                {/* ROI */}
                <div className="w-full bg-[#F4F4F0] px-6 py-32 border-b border-primary/10">
                  <div className="max-w-4xl mx-auto text-center space-y-8">
                    <span className="text-sm font-mono uppercase tracking-widest text-primary">
                      Design Confidence
                    </span>
                    <h2 className="text-5xl md:text-7xl font-display text-primary text-pretty tracking-tight">
                      See the Future of Your Landscape Before Breaking Ground.
                    </h2>
                  </div>
                </div>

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

                {/* General Sections */}
                <div
                  id="about"
                  className="w-full bg-[#EAEAE5] px-6 py-32 border-t border-primary/10"
                >
                  <div className="max-w-4xl mx-auto text-center space-y-8">
                    <span className="text-sm font-mono uppercase tracking-widest text-primary">
                      Our Philosophy
                    </span>
                    <h2 className="text-4xl md:text-5xl font-display font-medium text-primary text-pretty tracking-tight">
                      Heritage Meets Innovation.
                    </h2>
                    <p className="text-zinc-600 font-light leading-relaxed max-w-2xl mx-auto">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                      ullamco laboris nisi ut aliquip ex ea commodo consequat.
                      Duis aute irure dolor in reprehenderit in voluptate velit
                      esse cillum dolore eu fugiat nulla pariatur. Excepteur
                      sint occaecat cupidatat non proident, sunt in culpa qui
                      officia deserunt mollit anim id est laborum.
                    </p>
                  </div>
                </div>

                <div id="services" className="w-full bg-white px-6 py-32">
                  <div className="max-w-[1800px] mx-auto">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                      <div className="space-y-8">
                        <span className="text-sm font-mono uppercase tracking-widest text-primary">
                          Services
                        </span>
                        <h2 className="text-4xl md:text-5xl font-display font-medium text-zinc-900 text-pretty tracking-tight">
                          Comprehensive Design Intelligence.
                        </h2>
                        <ul className="space-y-6">
                          {SERVICES.map((service) => (
                            <li
                              key={service}
                              className="flex items-center gap-4 text-xl font-display text-zinc-700"
                            >
                              <div className="w-2 h-2 rounded-full bg-primary" />
                              {service}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="aspect-square bg-zinc-100 rounded-2xl overflow-hidden relative group">
                        <img
                          src="https://snipboard.io/wXfPAV.jpg"
                          alt="Services"
                          width={600}
                          height={600}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale group-hover:grayscale-0 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  id="contact"
                  className="w-full bg-zinc-900 text-[#F4F4F0] px-6 py-32"
                >
                  <div className="max-w-4xl mx-auto text-center space-y-8">
                    <h2 className="text-4xl md:text-5xl font-display font-medium text-pretty tracking-tight">
                      Start Your Transformation.
                    </h2>
                    <p className="text-zinc-400 font-light text-xl">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    </p>
                    <a
                      href="mailto:hello@lawnscape.ai"
                      className="inline-block text-3xl md:text-5xl font-mono underline decoration-primary decoration-2 underline-offset-8 hover:text-primary transition-colors"
                    >
                      hello@lawnscape.ai
                    </a>
                  </div>
                </div>

                {/* Final CTA */}
                <div className="w-full bg-[#EAEAE5] py-32 px-6 text-center">
                  <h2 className="text-5xl md:text-7xl font-display font-medium mb-12 text-primary opacity-90 text-pretty tracking-tight">
                    Upload Your First Project Photo for Free Today.
                  </h2>
                  <MagneticButton
                    onClick={() => setView("generator")}
                    variant="secondary"
                    microcopy="Takes 30 seconds"
                  >
                    <span className="font-display italic text-xl">Start Drafting</span>
                  </MagneticButton>
                </div>
              </div>
            )}
            {view === "generator" && (
              <motion.div
                key="generator"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 w-full"
              >
                <Suspense fallback={<LoadingSpinner />}>
                  <Generator />
                </Suspense>
              </motion.div>
            )}
            {view === "demo" && (
              <motion.div
                key="demo"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 w-full"
              >
                <Suspense fallback={<LoadingSpinner />}>
                  <WidgetsDemo />
                </Suspense>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </Shell>
    </SmoothScroll>
  );
}

export default App;
