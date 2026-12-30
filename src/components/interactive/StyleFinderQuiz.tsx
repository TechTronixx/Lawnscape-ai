import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";

type QuizQuestion = {
  id: string;
  question: string;
  options: {
    label: string;
    value: string;
    image?: string;
  }[];
};

type StyleResult = {
  style: string;
  title: string;
  description: string;
  characteristics: string[];
  plants: string[];
  materials: string[];
  image?: string;
  prompt: string;
};

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "climate",
    question: "What's your local climate?",
    options: [
      { label: "Hot & Dry", value: "desert", image: "/results/pergola-desert.webp" },
      { label: "Temperate", value: "temperate", image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=400&q=80" },
      { label: "Tropical", value: "tropical", image: "/results/pergola-tropical.webp" },
      { label: "Cool & Moist", value: "cool", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80" },
    ],
  },
  {
    id: "aesthetic",
    question: "Pick an aesthetic that resonates",
    options: [
      { label: "Minimal & Modern", value: "modern" },
      { label: "Rustic & Natural", value: "rustic" },
      { label: "Zen & Peaceful", value: "zen" },
      { label: "Lush & Romantic", value: "romantic" },
    ],
  },
  {
    id: "maintenance",
    question: "How much maintenance are you willing to do?",
    options: [
      { label: "Low - Set and forget", value: "low" },
      { label: "Medium - Monthly care", value: "medium" },
      { label: "High - Weekly attention", value: "high" },
    ],
  },
  {
    id: "priority",
    question: "What's your top priority?",
    options: [
      { label: "Entertaining guests", value: "entertaining" },
      { label: "Personal retreat", value: "retreat" },
      { label: "Environmental impact", value: "eco" },
      { label: "Curb appeal", value: "curb" },
    ],
  },
  {
    id: "budget",
    question: "What's your budget comfort level?",
    options: [
      { label: "Budget-conscious", value: "budget" },
      { label: "Moderate investment", value: "moderate" },
      { label: "Premium quality", value: "premium" },
    ],
  },
];

const STYLE_RESULTS: Record<string, StyleResult> = {
  modern_minimalist: {
    style: "modern_minimalist",
    title: "Modern Minimalist",
    description: "Clean lines, geometric precision, and architectural planting create a sophisticated low-maintenance sanctuary.",
    characteristics: ["Geometric layouts", "Neutral palette", "Low maintenance", "Sculptural elements"],
    plants: ["Ornamental grasses", "Succulents", "Bamboo", "Agave"],
    materials: ["Concrete pavers", "Corten steel", "Gravel", "Linear lighting"],
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200",
    prompt: "Modern minimalist landscape with geometric concrete pavers, ornamental grasses, clean lines, corten steel planters, and subtle linear lighting",
  },
  tuscan_villa: {
    style: "tuscan_villa",
    title: "Tuscan Villa",
    description: "Mediterranean warmth with terracotta, olive trees, and stone pathways evoke timeless Italian elegance.",
    characteristics: ["Rustic charm", "Warm tones", "Natural stone", "Herb gardens"],
    plants: ["Olive trees", "Lavender", "Rosemary", "Cypress"],
    materials: ["Terracotta", "Limestone", "Gravel paths", "Clay pots"],
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200",
    prompt: "Tuscan villa garden with olive trees, terracotta planters, limestone pathways, lavender borders, and Mediterranean cypress trees",
  },
  zen_garden: {
    style: "zen_garden",
    title: "Japanese Zen Garden",
    description: "Minimalist serenity through raked gravel, carefully placed stones, and contemplative water features.",
    characteristics: ["Peaceful atmosphere", "Symbolic design", "Natural balance", "Meditative spaces"],
    plants: ["Bamboo", "Japanese maple", "Moss", "Bonsai"],
    materials: ["Raked gravel", "River stones", "Bamboo fencing", "Stone lanterns"],
    image: "/results/red-brick-zen.webp",
    prompt: "Japanese zen garden with raked gravel patterns, bamboo grove, stone lanterns, moss garden, and tranquil water feature",
  },
  cottage_garden: {
    style: "cottage_garden",
    title: "English Cottage Garden",
    description: "Romantic abundance with climbing roses, wildflowers, and winding paths create a storybook escape.",
    characteristics: ["Lush planting", "Colorful blooms", "Informal layout", "Romantic feel"],
    plants: ["Climbing roses", "Delphiniums", "Foxgloves", "Lavender"],
    materials: ["Stone pathways", "Picket fencing", "Arbors", "Cottage-style planters"],
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=1200",
    prompt: "English cottage garden with climbing roses, stone pathway, wildflower borders, white picket fence, and romantic arbor",
  },
  desert_modern: {
    style: "desert_modern",
    title: "Desert Modern",
    description: "Sustainable xeriscaping with native cacti and sculptural agave embraces the beauty of arid landscapes.",
    characteristics: ["Water-efficient", "Native plants", "Bold forms", "Sustainable"],
    plants: ["Saguaro cactus", "Agave", "Ocotillo", "Desert marigold"],
    materials: ["Decomposed granite", "Boulder accents", "Corten steel", "Drought-tolerant ground cover"],
    image: "/results/pergola-desert.webp",
    prompt: "Desert modern landscape with native saguaro cactus, sculptural agave, decomposed granite pathways, boulder groupings, and corten steel accents",
  },
  tropical_paradise: {
    style: "tropical_paradise",
    title: "Tropical Paradise",
    description: "Exotic vibrancy with lush palms, bold foliage, and colorful blooms transport you to a private resort.",
    characteristics: ["Lush & layered", "Bold colors", "Exotic plants", "Resort feel"],
    plants: ["Palm trees", "Bird of paradise", "Hibiscus", "Monstera"],
    materials: ["Natural wood decking", "Water features", "Tiki lighting", "Stone accents"],
    image: "/results/pergola-tropical.webp",
    prompt: "Tropical paradise landscape with tall palm trees, bird of paradise flowers, lush monstera, natural wood deck, and cascading water feature",
  },
};

function determineStyle(answers: Record<string, string>): StyleResult {
  const { climate, aesthetic, maintenance, priority } = answers;

  // Simple matching logic
  if (aesthetic === "modern" && maintenance === "low") {
    return STYLE_RESULTS.modern_minimalist;
  }
  if (aesthetic === "rustic" || climate === "temperate") {
    return STYLE_RESULTS.tuscan_villa;
  }
  if (aesthetic === "zen" && maintenance !== "high") {
    return STYLE_RESULTS.zen_garden;
  }
  if (aesthetic === "romantic" || priority === "retreat") {
    return STYLE_RESULTS.cottage_garden;
  }
  if (climate === "desert" || (maintenance === "low" && priority === "eco")) {
    return STYLE_RESULTS.desert_modern;
  }
  if (climate === "tropical") {
    return STYLE_RESULTS.tropical_paradise;
  }

  // Default fallback
  return STYLE_RESULTS.modern_minimalist;
}

interface StyleFinderQuizProps {
  onGenerate: (style: { name: string; description: string }) => void;
}

export function StyleFinderQuiz({ onGenerate }: StyleFinderQuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);

  const progress = ((currentQuestion + 1) / QUIZ_QUESTIONS.length) * 100;
  const result = showResults ? determineStyle(answers) : null;

  const handleAnswer = useCallback((questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));

    if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
      setTimeout(() => {
        setCurrentQuestion((prev) => prev + 1);
      }, 300);
    } else {
      setTimeout(() => {
        setShowResults(true);
      }, 300);
    }
  }, [currentQuestion]);

  const handleBack = useCallback(() => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  }, [currentQuestion]);

  const handleRestart = useCallback(() => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
  }, []);

  return (
    <section className="relative w-full min-h-screen bg-gradient-to-br from-[#F4F4F0] via-white to-[#EAEAE5] py-16 px-6 flex items-center justify-center">
      <div className="max-w-4xl w-full">
        <AnimatePresence mode="wait">
          {!showResults ? (
            <motion.div
              key="quiz"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              {/* Header */}
              <div className="text-center space-y-4">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-white/60 backdrop-blur-sm"
                >
                  <Icon icon="solar:star-bold" className="w-4 h-4 text-primary" aria-hidden="true" />
                  <span className="text-xs font-mono uppercase tracking-widest text-primary">
                    Style Finder Quiz
                  </span>
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-4xl md:text-5xl font-display font-medium text-primary"
                >
                  Discover Your Perfect Landscape Style
                </motion.h2>
              </div>

              {/* Progress Bar */}
              <div className="relative h-2 bg-white/60 rounded-full overflow-hidden backdrop-blur-sm">
                <motion.div
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-[#5A7D33] rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                />
              </div>

              {/* Question Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentQuestion}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-primary/10"
                >
                  <div className="space-y-8">
                    {/* Question Number */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-mono text-zinc-500">
                        Question {currentQuestion + 1} of {QUIZ_QUESTIONS.length}
                      </span>
                      {currentQuestion > 0 && (
                        <button
                          onClick={handleBack}
                          className="flex items-center gap-2 text-sm font-mono text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded"
                        >
                          <Icon icon="solar:alt-arrow-left-linear" className="w-4 h-4" aria-hidden="true" />
                          Back
                        </button>
                      )}
                    </div>

                    {/* Question Text */}
                    <h3 className="text-3xl font-display text-zinc-900">
                      {QUIZ_QUESTIONS[currentQuestion].question}
                    </h3>

                    {/* Options */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {QUIZ_QUESTIONS[currentQuestion].options.map((option, index) => (
                        <motion.button
                          key={option.value}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          onClick={() =>
                            handleAnswer(QUIZ_QUESTIONS[currentQuestion].id, option.value)
                          }
                          className="group relative overflow-hidden rounded-2xl border-2 border-black/5 hover:border-primary/50 transition-all duration-300 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 bg-[#F4F4F0] hover:shadow-xl"
                        >
                          {option.image && (
                            <div className="aspect-video overflow-hidden">
                              <img
                                src={option.image}
                                alt=""
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 motion-reduce:group-hover:scale-100"
                              />
                            </div>
                          )}
                          <div className="p-6 flex items-center justify-between">
                            <span className="text-lg font-display text-zinc-900 group-hover:text-primary transition-colors">
                              {option.label}
                            </span>
                            <Icon icon="solar:alt-arrow-right-linear"
                              className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all"
                              aria-hidden="true"
                            />
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="space-y-8"
            >
              {/* Results Header */}
              <div className="text-center space-y-4">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary bg-primary/10 backdrop-blur-sm"
                >
                  <Icon icon="solar:star-bold" className="w-4 h-4 text-primary" aria-hidden="true" />
                  <span className="text-xs font-mono uppercase tracking-widest text-primary font-medium">
                    Your Perfect Style
                  </span>
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-5xl md:text-6xl font-display font-medium text-primary"
                >
                  {result?.title}
                </motion.h2>
              </div>

              {/* Result Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-primary/10"
              >
                {/* Hero Image */}
                {result?.image && (
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={result.image}
                      alt={`${result.title} landscape style`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {/* Content */}
                <div className="p-8 md:p-12 space-y-8">
                  <p className="text-xl text-zinc-600 font-light leading-relaxed">
                    {result?.description}
                  </p>

                  {/* Characteristics Grid */}
                  <div className="grid md:grid-cols-3 gap-8">
                    <div>
                      <h4 className="text-sm font-mono uppercase tracking-wider text-primary mb-4">
                        Characteristics
                      </h4>
                      <ul className="space-y-2">
                        {result?.characteristics.map((char) => (
                          <li key={char} className="flex items-center gap-2 text-sm text-zinc-700">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                            {char}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-sm font-mono uppercase tracking-wider text-primary mb-4">
                        Signature Plants
                      </h4>
                      <ul className="space-y-2">
                        {result?.plants.map((plant) => (
                          <li key={plant} className="flex items-center gap-2 text-sm text-zinc-700">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                            {plant}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-sm font-mono uppercase tracking-wider text-primary mb-4">
                        Key Materials
                      </h4>
                      <ul className="space-y-2">
                        {result?.materials.map((material) => (
                          <li key={material} className="flex items-center gap-2 text-sm text-zinc-700">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                            {material}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* CTAs */}
                  <div className="flex flex-col md:flex-row gap-4">
                    <button
                      onClick={() => result && onGenerate({ name: result.title, description: result.prompt })}
                      className="flex-1 px-6 py-4 bg-primary text-white rounded-full font-display italic text-lg shadow-xl hover:shadow-2xl hover:bg-[#3A4A38] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                    >
                      Generate in This Style →
                    </button>
                    <button
                      onClick={handleRestart}
                      className="px-6 py-4 border-2 border-primary/20 text-primary rounded-full font-display hover:bg-primary/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                    >
                      Retake Quiz
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
