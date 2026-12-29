import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";

type LandscapeStyle = {
  id: string;
  name: string;
  description: string;
  vibe: string;
  image?: string;
  keywords: string[];
};

// Hoist static data outside component (Vercel best practice)
const STYLES: LandscapeStyle[] = [
  {
    id: "tuscan",
    name: "Tuscan Villa",
    description: "Mediterranean elegance with olive trees, terracotta, and stone pathways.",
    vibe: "Warm, Rustic, Timeless",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop",
    keywords: ["Olive Trees", "Stone Walls", "Terracotta", "Cypress"],
  },
  {
    id: "zen",
    name: "Japanese Zen",
    description: "Minimalist serenity with gravel gardens, bamboo, and water features.",
    vibe: "Peaceful, Balanced, Minimal",
    keywords: ["Bamboo", "Gravel", "Bonsai", "Water Feature"],
  },
  {
    id: "modern",
    name: "Modern Minimalist",
    description: "Clean lines with geometric planting, concrete, and sculptural elements.",
    vibe: "Bold, Architectural, Sleek",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=800&auto=format&fit=crop",
    keywords: ["Geometric", "Concrete", "Succulents", "Linear"],
  },
  {
    id: "cottage",
    name: "English Cottage",
    description: "Romantic abundance with climbing roses, wildflowers, and winding paths.",
    vibe: "Charming, Lush, Romantic",
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=800&auto=format&fit=crop",
    keywords: ["Roses", "Wildflowers", "Stone Path", "Cottage Garden"],
  },
  {
    id: "tropical",
    name: "Tropical Paradise",
    description: "Exotic vibrancy with palms, bold foliage, and colorful blooms.",
    vibe: "Vibrant, Exotic, Lush",
    image: "/results/red-brick-tropical.webp",
    keywords: ["Palms", "Tropical Flowers", "Bold Foliage", "Colorful"],
  },
  {
    id: "desert",
    name: "Desert Modern",
    description: "Xeriscaping with native cacti, agave, and warm earth tones.",
    vibe: "Sustainable, Native, Sculptural",
    image: "/results/tudor-desert.webp",
    keywords: ["Cacti", "Agave", "Rock Garden", "Drought-Tolerant"],
  },
] as const;

type LandscapeStyleCardsProps = {
  onStyleSelect?: (style: LandscapeStyle) => void;
};

export function LandscapeStyleCards({ onStyleSelect }: LandscapeStyleCardsProps) {
  const [selectedStyle, setSelectedStyle] = useState<string | null>(null);

  // Memoize handlers (Vercel best practice)
  const handleSelectStyle = useCallback(
    (style: LandscapeStyle) => {
      setSelectedStyle(style.id);
      onStyleSelect?.(style);
    },
    [onStyleSelect]
  );

  const handleGenerateClick = useCallback(() => {
    const selected = STYLES.find((s) => s.id === selectedStyle);
    if (selected) {
      onStyleSelect?.(selected);
    }
  }, [selectedStyle, onStyleSelect]);

  // Simple expression - no need for useMemo (rerender-simple-expression-in-memo)
  const selectedStyleData = STYLES.find((s) => s.id === selectedStyle);

  return (
    <section className="relative w-full bg-[#F4F4F0] py-24 px-6">
      <div className="max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-white/60 backdrop-blur-sm mb-6"
          >
            <Icon icon="solar:star-bold" className="w-4 h-4 text-primary" />
            <span className="text-xs font-mono uppercase tracking-widest text-primary">
              Explore Styles
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-display font-medium text-primary mb-6 tracking-tight"
          >
            Discover Your Landscape Vision
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-zinc-600 font-light max-w-2xl mx-auto"
          >
            Select a style to see how AI transforms your outdoor space with
            architectural precision.
          </motion.p>
        </div>

        {/* Style Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {STYLES.map((style, index) => {
            const isSelected = selectedStyle === style.id;

            return (
              <motion.button
                key={style.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => handleSelectStyle(style)}
                className={`group relative overflow-hidden rounded-2xl bg-white border-2 transition-all duration-500 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                  isSelected
                    ? "border-primary shadow-2xl scale-[1.02]"
                    : "border-black/5 hover:border-primary/30 hover:shadow-xl"
                }`}
              >
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden bg-zinc-100">
                  {style.image ? (
                    <img
                      src={style.image}
                      alt={`${style.name} landscape style example`}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      loading="lazy"
                    />
                  ) : (
                    <p className="flex h-full items-center justify-center text-sm font-mono text-zinc-500">
                      Example coming soon
                    </p>
                  )}

                  {/* Gradient Overlay - Using brand colors */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                  />

                  {/* Selected Badge */}
                  <AnimatePresence>
                    {isSelected && (
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        exit={{ scale: 0, rotate: 180 }}
                        className="absolute top-4 right-4 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center shadow-lg"
                      >
                        <Icon icon="solar:check-circle-bold" className="w-6 h-6" />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Vibe Tag */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="inline-flex px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-primary/10 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 motion-reduce:transition-none">
                      <span className="text-xs font-mono uppercase tracking-wider text-primary">
                        {style.vibe}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-2xl font-display text-zinc-900 mb-2">
                      {style.name}
                    </h3>
                    <p className="text-sm text-zinc-600 font-light leading-relaxed">
                      {style.description}
                    </p>
                  </div>

                  {/* Keywords */}
                  <div className="flex flex-wrap gap-2">
                    {style.keywords.map((keyword) => (
                      <span
                        key={keyword}
                        className="px-3 py-1 text-xs font-mono bg-[#F4F4F0] text-zinc-700 rounded-full border border-black/5"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <motion.div
                    className="pt-2 flex items-center gap-2"
                    animate={{
                      opacity: isSelected ? 1 : 0.6,
                    }}
                  >
                    <span className="text-sm font-display italic text-primary group-hover:underline underline-offset-4 decoration-2">
                      {isSelected ? "Selected - Generate Now" : "Try This Style"}
                    </span>
                    <Icon
                      icon="solar:arrow-right-linear"
                      className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform"
                    />
                  </motion.div>
                </div>

                {/* Decorative Corner Accent */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
              </motion.button>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <AnimatePresence>
          {selectedStyle && selectedStyleData && (
            <motion.div
              initial={{ opacity: 0, y: 20, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: 20, height: 0 }}
              className="mt-12 text-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleGenerateClick}
                className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-white font-display italic text-lg rounded-full shadow-xl hover:shadow-2xl hover:bg-[#3A4A38] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <Icon icon="solar:stars-bold" className="w-5 h-5" />
                Generate in {selectedStyleData.name} Style
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
