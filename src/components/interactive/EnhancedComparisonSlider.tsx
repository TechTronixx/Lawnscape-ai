import { useState, useRef, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";

type Hotspot = {
  id: string;
  x: number; // percentage
  y: number; // percentage
  title: string;
  description: string;
  beforeLabel?: string;
  afterLabel?: string;
};

type EnhancedComparisonSliderProps = {
  beforeImage: string;
  afterImage: string;
  hotspots?: Hotspot[];
  title?: string;
  subtitle?: string;
};

const DEFAULT_HOTSPOTS: Hotspot[] = [
  {
    id: "1",
    x: 25,
    y: 40,
    title: "Native Plant Integration",
    description: "Drought-resistant native species replace water-intensive lawn",
    beforeLabel: "Generic grass",
    afterLabel: "Native wildflowers",
  },
  {
    id: "2",
    x: 65,
    y: 30,
    title: "Hardscape Refinement",
    description: "Natural stone pathway with permeable surface for drainage",
    beforeLabel: "Concrete slab",
    afterLabel: "Natural stone",
  },
  {
    id: "3",
    x: 50,
    y: 70,
    title: "Lighting Design",
    description: "Strategic uplighting creates depth and evening ambiance",
    beforeLabel: "No lighting",
    afterLabel: "Architectural lighting",
  },
];

export function EnhancedComparisonSlider({
  beforeImage,
  afterImage,
  hotspots = DEFAULT_HOTSPOTS,
  title = "AI-Powered Transformation",
  subtitle = "Drag to reveal the architectural vision",
}: EnhancedComparisonSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);
  const [showHotspots, setShowHotspots] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback(
    (clientX: number) => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const percentage = (x / rect.width) * 100;
      setSliderPosition(Math.max(0, Math.min(100, percentage)));
    },
    []
  );

  const handleMouseDown = useCallback(() => {
    setIsDragging(true);
  }, []);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging) return;
      handleMove(e.clientX);
    },
    [isDragging, handleMove]
  );

  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      if (!isDragging || !e.touches[0]) return;
      handleMove(e.touches[0].clientX);
    },
    [isDragging, handleMove]
  );

  useEffect(() => {
    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      document.addEventListener("touchmove", handleTouchMove);
      document.addEventListener("touchend", handleMouseUp);
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove]);

  return (
    <div className="relative w-full bg-[#F4F4F0] py-16 px-6">
      <div className="max-w-[1400px] mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-white/60 backdrop-blur-sm"
          >
            <Icon icon="solar:star-bold" className="w-4 h-4 text-primary" aria-hidden="true" />
            <span className="text-xs font-mono uppercase tracking-widest text-primary">
              Interactive Demo
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-medium text-primary tracking-tight"
          >
            {title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-zinc-600 font-light"
          >
            {subtitle}
          </motion.p>
        </div>

        {/* Comparison Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="relative"
        >
          <div
            ref={containerRef}
            className="relative w-full aspect-video rounded-3xl overflow-hidden bg-zinc-900 shadow-2xl cursor-ew-resize select-none group border-4 border-white"
            onMouseDown={handleMouseDown}
            onTouchStart={handleMouseDown}
          >
            {/* Before Image */}
            <div className="absolute inset-0 w-full h-full">
              <img
                src={beforeImage}
                alt="Original landscape before transformation"
                className="w-full h-full object-cover"
                draggable={false}
              />
              <div className="absolute top-6 left-6 px-4 py-2 bg-black/60 backdrop-blur-sm text-white text-sm font-mono uppercase tracking-wider rounded-full border border-white/20">
                Before
              </div>
            </div>

            {/* After Image (Clipped) */}
            <div
              className="absolute inset-0 w-full h-full overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <img
                src={afterImage}
                alt="Transformed landscape design by AI"
                className="w-full h-full object-cover"
                draggable={false}
              />
              <div className="absolute top-6 right-6 px-4 py-2 bg-primary/90 backdrop-blur-sm text-white text-sm font-mono uppercase tracking-wider rounded-full border border-white/20">
                After
              </div>
            </div>

            {/* Slider Handle */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white shadow-2xl"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-white rounded-full shadow-2xl flex items-center justify-center border-4 border-primary group-hover:scale-110 transition-transform motion-reduce:group-hover:scale-100">
                <div className="flex gap-1">
                  <div className="w-1 h-6 bg-primary rounded-full"></div>
                  <div className="w-1 h-6 bg-primary rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Hotspots */}
            <AnimatePresence>
              {showHotspots &&
                hotspots.map((hotspot, index) => {
                  const isActive = activeHotspot === hotspot.id;

                  return (
                    <motion.button
                      key={hotspot.id}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveHotspot(isActive ? null : hotspot.id);
                      }}
                      className={`absolute w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary ${
                        isActive
                          ? "bg-primary border-white scale-125 shadow-2xl"
                          : "bg-white/90 backdrop-blur-sm border-primary/30 hover:scale-110 hover:bg-primary hover:border-white"
                      }`}
                      style={{
                        left: `${hotspot.x}%`,
                        top: `${hotspot.y}%`,
                        transform: "translate(-50%, -50%)",
                      }}
                      aria-label={`View details about ${hotspot.title}`}
                    >
                      <motion.div
                        animate={{
                          scale: isActive ? 1 : [1, 1.2, 1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: isActive ? 0 : Infinity,
                        }}
                      >
                        <Icon icon="solar:info-circle-bold"
                          className={`w-5 h-5 ${
                            isActive ? "text-white" : "text-primary"
                          }`}
                          aria-hidden="true"
                        />
                      </motion.div>

                      {/* Pulse Ring */}
                      {!isActive && (
                        <motion.div
                          className="absolute inset-0 rounded-full border-2 border-primary"
                          animate={{
                            scale: [1, 1.5, 1.5],
                            opacity: [0.5, 0, 0],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                          }}
                        />
                      )}
                    </motion.button>
                  );
                })}
            </AnimatePresence>

            {/* Hotspot Details Modal */}
            <AnimatePresence>
              {activeHotspot && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="absolute bottom-6 left-6 right-6 md:max-w-md bg-white/95 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-primary/10 z-20"
                  onClick={(e) => e.stopPropagation()}
                >
                  {(() => {
                    const hotspot = hotspots.find((h) => h.id === activeHotspot);
                    if (!hotspot) return null;

                    return (
                      <>
                        <button
                          onClick={() => setActiveHotspot(null)}
                          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                          aria-label="Close hotspot details"
                        >
                          <Icon icon="solar:close-circle-bold" className="w-4 h-4 text-zinc-600" aria-hidden="true" />
                        </button>

                        <div className="pr-8">
                          <h4 className="text-xl font-display text-primary mb-2">
                            {hotspot.title}
                          </h4>
                          <p className="text-sm text-zinc-600 font-light leading-relaxed mb-4">
                            {hotspot.description}
                          </p>

                          {hotspot.beforeLabel && hotspot.afterLabel && (
                            <div className="flex gap-3 text-xs font-mono">
                              <div className="flex-1 px-3 py-2 bg-zinc-100 rounded-lg">
                                <span className="text-zinc-500 uppercase tracking-wider block mb-1">
                                  Before
                                </span>
                                <span className="text-zinc-800">{hotspot.beforeLabel}</span>
                              </div>
                              <div className="flex-1 px-3 py-2 bg-primary/10 rounded-lg border border-primary/20">
                                <span className="text-primary uppercase tracking-wider block mb-1">
                                  After
                                </span>
                                <span className="text-primary font-medium">
                                  {hotspot.afterLabel}
                                </span>
                              </div>
                            </div>
                          )}
                        </div>
                      </>
                    );
                  })()}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Toggle Hotspots Button */}
          <div className="flex justify-center mt-6">
            <button
              onClick={() => setShowHotspots(!showHotspots)}
              className="px-6 py-3 rounded-full border border-primary/20 bg-white/60 backdrop-blur-sm hover:bg-white hover:border-primary/40 transition-colors text-sm font-mono uppercase tracking-wider text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              {showHotspots ? "Hide Details" : "Show Details"}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
