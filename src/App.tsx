import { useState, lazy, Suspense } from "react";
import { Shell } from "./components/layout/Shell";
import { Navigation, type View } from "./components/layout/Navigation";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { SmoothScroll } from "./components/ui/SmoothScroll";
import { TextReveal } from "./components/ui/TextReveal";
import { ScrollInvitation } from "./components/ui/ScrollInvitation";
import { ProgressDots } from "./components/ui/ProgressDots";
import { MagneticButton } from "./components/ui/MagneticButton";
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
// Real output from the photo test, unedited. See docs/test-results.md.
const TEST_RESULTS = [
  { title: "Palm Jumeirah Villas", style: "Desert", slug: "dubai-villas", after: "desert" },
  { title: "Modern Pool Villa", style: "Tropical", slug: "pool-villa", after: "tropical" },
  { title: "Garden with Pergola", style: "Desert", slug: "pergola", after: "desert" },
] as const;

const VALUE_PROPS = [
  {
    title: "Know Your Limit",
    description: "Check a rent increase against Dubai's official rules.",
  },
  {
    title: "Reply with Confidence",
    description: "Copy a polite message to your landlord, in English or Arabic.",
  },
  {
    title: "Picture the Garden",
    description: "See your villa with new planting before you spend anything.",
  },
] as const;

const FEATURES = [
  "Checks the increase and the 90 days' notice",
  "Writes your reply in English or Arabic",
  "Answers rent questions from official sources",
  "Redesigns your garden from one photo",
  "Free to use, no sign-up",
] as const;

// Decree No. 43 of 2013, the same limits as src/lib/rent.ts
const RENT_LIMITS = [
  ["Up to 10%", "0%"],
  ["11% to 20%", "5%"],
  ["21% to 30%", "10%"],
  ["31% to 40%", "15%"],
  ["More than 40%", "20%"],
] as const;

const PROGRESS_SECTIONS = [
  { id: "hero", label: "Home" },
  { id: "rent", label: "Rent Check" },
  { id: "works", label: "Test Results" },
  { id: "value-props", label: "Why Choose Us" },
  { id: "comparison", label: "Compare" },
  { id: "styles", label: "Styles" },
  { id: "stats", label: "Stats" },
  { id: "about", label: "About" },
  { id: "services", label: "Features" },
  { id: "contact", label: "Contact" },
] as const;

// From the photo test in docs/test-results.md
const STATS = [
  { value: 10, suffix: "", label: "Homes Tested", tooltip: "Two garden styles each" },
  { value: 8, suffix: "/10", label: "Kept the Same House", tooltip: "In both styles, checked by eye" },
  { value: 8, suffix: "s", label: "Longest Wait per Image", tooltip: "Rounded up from 7.5 seconds" },
] as const;

const RentCheck = lazy(() =>
  import("./components/sections/RentCheck").then((m) => ({ default: m.RentCheck }))
);

// Loading fallback component
const LoadingSpinner = () => (
  <div className="flex items-center justify-center h-64">
    <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

function App() {
  const [view, setView] = useState<View>(() => {
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    if (
      hash === "#demo" ||
      hash === "#style-cards" ||
      hash === "#comparison-slider" ||
      hash === "#style-quiz"
    ) {
      return "demo";
    }
    return hash === "#rent-check" ? "rent" : "home";
  });

  // Carries the chosen style card into the generator
  const [startingPrompt, setStartingPrompt] = useState("");

  const navigate = (next: View) => {
    setStartingPrompt("");
    setView(next);
  };

  const startWithStyle = (style: { name: string; description: string }) => {
    setStartingPrompt(`${style.name} style. ${style.description}`);
    setView("generator");
  };

  // Parallax effect for hero headline
  const { scrollY } = useScroll();
  const heroParallaxY = useTransform(scrollY, [0, 500], [0, 150]);

  return (
    <SmoothScroll>
      <Shell>
        <div className="vignette" />
        <Navigation onNavigate={navigate} />

        <main className="flex-1 flex flex-col min-h-screen pt-0">
          <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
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
                              Dubai Homes.
                            </TextReveal>
                          </span>
                        </span>
                      </motion.h1>

                      <div className="flex flex-col md:flex-row gap-8 items-start md:items-center relative z-30">
                        <MagneticButton
                          onClick={() => navigate("rent")}
                          variant="primary"
                          microcopy="No signup required"
                        >
                          <span className="text-lg font-medium tracking-wide">Check My Rent</span>
                          <span>→</span>
                        </MagneticButton>
                        <MagneticButton
                          onClick={() => navigate("generator")}
                          variant="secondary"
                          microcopy="Two free designs a day"
                          className="px-8 py-4 md:px-10 md:py-5"
                        >
                          <span className="text-lg font-medium tracking-wide">Redesign My Garden</span>
                        </MagneticButton>
                        <p className="text-zinc-600 font-body text-sm max-w-xs leading-relaxed border-l border-zinc-300 pl-4">
                          Find out if your rent increase is allowed, and see your
                          villa with a new garden.
                        </p>
                      </div>
                    </motion.div>
                  </div>

                  <ScrollInvitation />
                </div>

                {/* Rent check */}
                <div id="rent" className="w-full bg-[#F4F4F0] px-6 py-24">
                  <div className="max-w-[1800px] mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center">
                    <div className="space-y-8">
                      <h2 className="text-4xl md:text-5xl font-display font-medium text-primary text-pretty tracking-tight">
                        “My Landlord Wants 20% More. Is That Allowed?”
                      </h2>
                      <p className="text-zinc-600 leading-relaxed max-w-xl">
                        Dubai limits how much rent can go up when you renew, and
                        your landlord has to tell you 90 days before. Enter your
                        rent and dates to see where you stand.
                      </p>
                      <button
                        type="button"
                        onClick={() => navigate("rent")}
                        className="bg-primary text-white px-8 py-4 rounded-full font-display hover:bg-[#3A4A38] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                      >
                        Check a rent increase
                      </button>
                    </div>
                    <div className="bg-white rounded-3xl border border-black/5 shadow-sm overflow-hidden">
                      <p className="px-6 md:px-8 py-4 text-xs font-mono uppercase tracking-widest text-muted-foreground">
                        Dubai's limits at renewal
                      </p>
                      <table className="w-full text-left text-zinc-700">
                        <thead className="text-xs text-zinc-500">
                          <tr>
                            <th className="font-normal px-6 md:px-8 pb-3">Your rent is below average by</th>
                            <th className="font-normal px-6 md:px-8 pb-3 text-right">Most it can rise</th>
                          </tr>
                        </thead>
                        <tbody className="font-display">
                          {RENT_LIMITS.map(([below, limit]) => (
                            <tr key={below} className="border-t border-black/5">
                              <td className="px-6 md:px-8 py-3">{below}</td>
                              <td className="px-6 md:px-8 py-3 text-right text-primary font-medium">{limit}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      <p className="px-6 md:px-8 py-4 border-t border-black/5 text-xs text-zinc-500">
                        Source: Decree No. 43 of 2013
                      </p>
                    </div>
                  </div>
                </div>

                {/* Test Results */}
                <div id="works" className="w-full bg-linear-to-b from-[#F4F4F0] to-white px-6 py-24 border-b border-primary/10">
                  <div className="max-w-[1800px] mx-auto">
                    <div className="mb-12 space-y-4">
                      <h2 className="text-4xl font-display font-medium text-primary text-pretty tracking-tight">
                        Real Test Results
                      </h2>
                      <p className="text-zinc-600 font-light">
                        Garden designs straight from the AI, with no retouching.
                      </p>
                    </div>

                    <motion.div
                      className="grid md:grid-cols-3 gap-8"
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: "-100px" }}
                      variants={{
                        hidden: {},
                        visible: { transition: { staggerChildren: 0.1 } },
                      }}
                    >
                      {TEST_RESULTS.map((item) => (
                        <motion.div
                          key={item.slug}
                          variants={{
                            hidden: { opacity: 0, y: 30 },
                            visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
                          }}
                        >
                          <div className="space-y-2 mb-4">
                            {(["before", item.after] as const).map((image) => (
                              <img
                                key={image}
                                src={`/results/${item.slug}-${image}.webp`}
                                alt={
                                  image === "before"
                                    ? `${item.title}, original photo`
                                    : `${item.title} with a ${image} garden`
                                }
                                width={1024}
                                height={688}
                                className="w-full aspect-3/2 object-cover rounded-md bg-gray-100 shadow-lg"
                                loading="lazy"
                              />
                            ))}
                          </div>
                          <h3 className="text-xl font-display text-primary">{item.title}</h3>
                          <p className="text-xs font-mono uppercase text-muted-foreground mt-1">
                            {item.style} garden
                          </p>
                        </motion.div>
                      ))}
                    </motion.div>
                    <p className="mt-8 text-xs text-zinc-500">
                      Palm Jumeirah photo by Diego Delso,{" "}
                      <a
                        href="https://creativecommons.org/licenses/by-sa/3.0/"
                        target="_blank"
                        rel="noreferrer"
                        className="underline underline-offset-2"
                      >
                        CC BY-SA 3.0
                      </a>
                      , garden changed by AI. Other photos by @salvomedia and @alef_visuals on Unsplash.
                    </p>
                  </div>
                </div>

                {/* Value Props */}
                <div id="value-props" className="w-full bg-[#EAEAE5] px-6 py-32">
                  <div className="max-w-[1800px] mx-auto">
                    <h2 className="text-4xl md:text-5xl font-display font-medium text-center mb-24 text-primary text-pretty tracking-tight">
                      Two Free Tools for Life in Dubai.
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
                      Drag the Slider to See a Real Result
                    </h2>
                    <div className="aspect-video">
                      <Suspense fallback={<LoadingSpinner />}>
                        <ComparisonSlider
                          beforeImage="/results/dubai-villas-before.webp"
                          afterImage="/results/dubai-villas-desert.webp"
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
                    onStyleSelect={startWithStyle}
                  />
                  </Suspense>
                </div>

                {/* Comparison Stats */}
                <div id="stats" className="w-full bg-primary text-[#F4F4F0] px-6 py-32">
                  <div className="max-w-[1800px] mx-auto">
                    <h2 className="text-5xl font-display text-center mb-16 leading-tight text-pretty tracking-tight">
                      Tested on Real Homes.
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
                      Lawnscape started as a tool for picturing a garden before
                      anyone digs. You upload one photo, pick a style, and see
                      the same house with new ground, planting and paths. Now it
                      also helps people in Dubai check a rent increase before
                      they say yes.
                    </p>
                    <p className="text-sm text-zinc-600">
                      Designed and started by{" "}
                      <a href="https://github.com/TechTronixx" target="_blank" rel="noreferrer" className="text-primary underline underline-offset-2">
                        TechTronixx
                      </a>
                      . Rent check and AI by{" "}
                      <a href="https://github.com/qarnov" target="_blank" rel="noreferrer" className="text-primary underline underline-offset-2">
                        qarnov
                      </a>
                      .
                    </p>
                  </div>
                </div>

                <div id="services" className="w-full bg-white px-6 py-32">
                  <div className="max-w-[1800px] mx-auto">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                      <div className="space-y-8">
                        <span className="text-sm font-mono uppercase tracking-widest text-primary">
                          Features
                        </span>
                        <h2 className="text-4xl md:text-5xl font-display font-medium text-zinc-900 text-pretty tracking-tight">
                          Your Rent Checked. Your Garden Redesigned.
                        </h2>
                        <ul className="space-y-6">
                          {FEATURES.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-center gap-4 text-xl font-display text-zinc-700"
                            >
                              <div className="w-2 h-2 rounded-full bg-primary" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="aspect-square bg-zinc-100 rounded-2xl overflow-hidden relative group">
                        <img
                          src="/results/pergola-tropical.webp"
                          alt="Garden with a pergola, redesigned with tropical plants"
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
                      Found a bug or have an idea? Tell us on GitHub.
                    </p>
                    <a
                      href="https://github.com/TechTronixx/Lawnscape-ai/issues"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block text-3xl md:text-5xl font-mono underline decoration-primary decoration-2 underline-offset-8 hover:text-primary transition-colors"
                    >
                      Open an issue
                    </a>
                  </div>
                </div>

                {/* Final CTA */}
                <div className="w-full bg-[#EAEAE5] py-32 px-6 text-center">
                  <h2 className="text-5xl md:text-7xl font-display font-medium mb-12 text-primary opacity-90 text-pretty tracking-tight">
                    Upload a Photo of Your Villa for Free Today.
                  </h2>
                  <MagneticButton
                    onClick={() => navigate("generator")}
                    variant="secondary"
                    microcopy="Two free designs a day"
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
                  <Generator initialPrompt={startingPrompt} onCheckRent={() => navigate("rent")} />
                </Suspense>
              </motion.div>
            )}
            {view === "rent" && (
              <motion.div
                key="rent"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 w-full pt-16 px-6 pb-12"
              >
                <Suspense fallback={<LoadingSpinner />}>
                  <RentCheck />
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
                  <WidgetsDemo onStyleSelect={startWithStyle} />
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
