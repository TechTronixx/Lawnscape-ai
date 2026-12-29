import { useState, useRef, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { UploadZone } from "../components/ui/UploadZone";
import { PromptInput } from "../components/ui/PromptInput";
import { ComparisonSlider } from "../components/ui/ComparisonSlider";
import { ArrowLeft, AlertCircle, Download, RefreshCw } from "lucide-react";
import { DubaiGuide } from "../components/sections/DubaiGuide";
import { redesignGarden } from "../lib/redesign";

type Step = "upload" | "prompt" | "generating" | "result";

// Hoist static array outside component to prevent recreation on every render
const LANDSCAPE_STYLES = [
  "Modern Minimalist",
  "Tuscan",
  "Japanese Zen",
  "English Cottage",
  "Tropical",
] as const;

interface GeneratorProps {
  initialPrompt?: string;
}

export const Generator = ({ initialPrompt = "" }: GeneratorProps) => {
  const [step, setStep] = useState<Step>("upload");
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState(initialPrompt);
  const [error, setError] = useState<string | null>(null);
  // The description behind the image on screen, which may differ from the text box
  const [designedStyle, setDesignedStyle] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  // Cleanup Object URLs to prevent memory leaks
  useEffect(() => {
    return () => {
      if (originalImage) {
        URL.revokeObjectURL(originalImage);
      }
    };
  }, [originalImage]);

  useEffect(() => {
    return () => {
      if (generatedImage) {
        URL.revokeObjectURL(generatedImage);
      }
    };
  }, [generatedImage]);

  const handleImageSelect = useCallback((file: File) => {
    const url = URL.createObjectURL(file);
    setOriginalImage(url);
    setOriginalFile(file);
    setStep("prompt");
    setError(null);
  }, []);

  const handleGenerate = useCallback(async () => {
    if (!originalFile || !prompt.trim()) return;

    setStep("generating");
    setError(null);
    setIsGenerating(true);

    const controller = new AbortController();
    abortControllerRef.current = controller;
    const result = await redesignGarden(originalFile, prompt.trim(), controller.signal);
    // The person went back to upload while this was running
    if (controller.signal.aborted) return;

    if (result.success) {
      setGeneratedImage(result.imageUrl);
      setDesignedStyle(prompt.trim());
      setStep("result");
    } else {
      setError(result.error);
      setStep("prompt");
    }
    setIsGenerating(false);
  }, [originalFile, prompt]);

  const handleReset = useCallback(() => {
    // Cancel any ongoing generation
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setStep("upload");
    setOriginalImage(null);
    setOriginalFile(null);
    setGeneratedImage(null);
    setError(null);
    setIsGenerating(false);
  }, []);

  const handleDownload = useCallback(() => {
    if (!generatedImage) return;
    
    const link = document.createElement("a");
    link.href = generatedImage;
    link.download = `lawnscape-ai-${Date.now()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [generatedImage]);

  return (
    <div className="min-h-screen w-full bg-[#F4F4F0] pt-24 pb-12 px-6">
      <div className="max-w-[1800px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:h-[calc(100vh-8rem)]">
        {/* LEFT COLUMN: VISUALIZER */}
        <div className="lg:col-span-8 flex flex-col gap-6 h-full">
          {/* Navigation: Return to Upload */}
          {step !== "upload" && (
            <motion.button
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={handleReset}
              aria-label="Return to upload"
              className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest hover:text-primary/60 transition-colors w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded"
            >
              <ArrowLeft className="w-3 h-3" aria-hidden="true" />
              Return to Upload
            </motion.button>
          )}

          {/* Main Canvas */}
          <div className="flex-1 min-h-[60vh] lg:min-h-0 bg-white border border-black/5 rounded-3xl shadow-sm overflow-hidden relative group">
            {step === "upload" ? (
              <div className="absolute inset-0 flex items-center justify-center p-12">
                <div className="max-w-xl w-full">
                  <UploadZone onImageSelected={handleImageSelect} />
                </div>
              </div>
            ) : (
              <div className="w-full h-full relative">
                {/* Original Image (for prompt step) */}
                {(step === "prompt" || step === "generating") && (
                  <img
                    src={originalImage!}
                    alt="Original landscape photo"
                    width={1200}
                    height={800}
                    className={`w-full h-full object-cover transition-all duration-[3s] motion-reduce:transition-none ${
                      step === "generating"
                        ? "filter grayscale blur-sm scale-110 motion-reduce:scale-100 motion-reduce:blur-none"
                        : ""
                    }`}
                  />
                )}

                {/* Loading Overlay: Sketching Effect */}
                {step === "generating" && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#F4F4F0]/90 z-20 backdrop-blur-md">
                    <div className="w-32 h-32 border border-primary/20 rounded-full flex items-center justify-center mb-6 relative">
                      <div className="absolute inset-0 border-t border-primary rounded-full animate-spin duration-[3s]" />
                      <span className="font-display italic text-3xl text-primary">
                        Ai
                      </span>
                    </div>
                    <div className="text-center space-y-2">
                      <h3 className="text-2xl font-display text-primary animate-pulse motion-reduce:animate-none">
                        Designing your garden...
                      </h3>
                      <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                        Usually takes a few seconds
                      </p>
                    </div>
                  </div>
                )}

                {/* Result View */}
                {step === "result" && generatedImage && (
                  <div className="absolute inset-0 animate-fade-in">
                    <ComparisonSlider
                      beforeImage={originalImage!}
                      afterImage={generatedImage}
                    />
                    <div className="absolute bottom-6 right-6 flex gap-4 z-20">
                      <button
                        onClick={handleDownload}
                        className="bg-white/90 backdrop-blur text-primary px-6 py-3 rounded-full font-display italic shadow-lg hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 flex items-center gap-2"
                      >
                        <Download className="w-4 h-4" aria-hidden="true" />
                        Download
                      </button>
                      <button
                        onClick={handleGenerate}
                        className="bg-white/90 backdrop-blur text-primary px-6 py-3 rounded-full font-display italic shadow-lg hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 flex items-center gap-2"
                      >
                        <RefreshCw className="w-4 h-4" aria-hidden="true" />
                        Try Again
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: CONTROLS */}
        <div className="lg:col-span-4 flex flex-col h-full gap-6">
          {/* Info Panel: Context & Actions */}
          <div className="bg-white p-8 rounded-3xl border border-black/5 flex-1 flex flex-col justify-center">
            <div className="mb-8">
              <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground border border-black/10 px-2 py-1 rounded-full">
                Stage
              </span>
              <div className="text-4xl font-display font-medium text-primary mt-4">
                {step === "upload" && "01 Source Import"}
                {step === "prompt" && "02 Vision Prompt"}
                {step === "generating" && "03 Synthesis"}
                {step === "result" && "04 Presentation"}
              </div>
            </div>

            <div className="space-y-6">
              <p className="text-zinc-500 font-light leading-relaxed">
                {step === "upload" &&
                  "Upload a clear photo of the existing site to begin the analysis. Compatible with JPG, PNG, and WEBP."}
                {step === "prompt" &&
                  "Describe the architectural atmosphere and landscape elements you wish to integrate. Be precise."}
                {step === "generating" &&
                  "The AI is redesigning the garden and keeping your house as it is."}
                {step === "result" &&
                  "Drag the slider to compare with the original. This is an AI concept, not a building plan, and it can get details wrong. Trying again uses one of today's free designs."}
              </p>

              {step === "prompt" && (
                <>
                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="landscape-style"
                        className="text-sm font-display font-medium text-primary"
                      >
                        Landscape Style
                      </label>
                      <p
                        id="landscape-style-desc"
                        className="text-xs text-muted-foreground mb-3"
                      >
                        Select landscape style for your space
                      </p>
                      <div
                        id="landscape-style"
                        role="group"
                        aria-labelledby="landscape-style-desc"
                        className="flex flex-wrap gap-2"
                      >
                        {LANDSCAPE_STYLES.map((style) => (
                          <button
                            key={style}
                            onClick={() =>
                              setPrompt((prev) =>
                                prev
                                  ? `${prev}, ${style} style`
                                  : `${style} style`
                              )
                            }
                            className="px-4 py-2 rounded-full border border-primary/20 text-xs font-mono uppercase hover:bg-primary hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus:bg-primary focus:text-white"
                          >
                            {style}
                          </button>
                        ))}
                      </div>
                    </div>
                    <PromptInput
                      value={prompt}
                      onChange={setPrompt}
                      onGenerate={handleGenerate}
                      isGenerating={isGenerating}
                    />
                  </div>
                </>
              )}

              {step === "result" && (
                <a
                  href="#dubai-guide"
                  className="inline-block bg-primary text-white px-6 py-3 rounded-full font-display hover:bg-[#3A4A38] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  Next: Ask About Buying
                </a>
              )}

              {/* Error Message */}
              {error && (
                <div
                  role="alert"
                  className="mt-6 p-4 bg-red-50 text-red-600 rounded-xl text-xs font-mono border border-red-100 flex items-center gap-2"
                >
                  <AlertCircle className="w-4 h-4" aria-hidden="true" />
                  {error}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {step === "result" && originalImage && generatedImage && (
        <DubaiGuide
          design={{ before: originalImage, after: generatedImage, style: designedStyle }}
        />
      )}
    </div>
  );
};
