import { Send } from "lucide-react";
import clsx from "clsx";

interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
  onGenerate: () => void;
  isGenerating: boolean;
}

const PRESETS = [
  "Minimalist Zen Garden with stone paths",
  "Modern Pool Deck with fire pit",
  "English Cottage Garden with wildflowers",
  "Desert Xeriscape with succulents",
];

export const PromptInput = ({
  value,
  onChange,
  onGenerate,
  isGenerating,
}: PromptInputProps) => {
  return (
    <div className="space-y-6">
      <div className="relative">
        <label htmlFor="vision-prompt" className="sr-only">
          Describe your landscape vision
        </label>
        <textarea
          id="vision-prompt"
          name="vision-prompt"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Describe the architectural vision (e.g., 'Modernist concrete patio with native drought-tolerant planting')..."
          className="w-full h-40 bg-white border border-black/10 rounded-xl p-6 text-lg font-light focus:outline-none focus:border-black/30 focus:ring-2 focus:ring-primary/20 resize-none transition-colors placeholder:text-muted-foreground/50"
          disabled={isGenerating}
          autoComplete="off"
          maxLength={500}
        />
        <div className="absolute bottom-4 right-4">
          <span
            aria-live="polite"
            className={clsx(
              "text-xs font-mono transition-colors",
              value.length > 20 ? "text-primary" : "text-muted-foreground/30"
            )}
          >
            {value.length} / 500
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Preset prompts">
        {PRESETS.map((preset) => (
          <button
            key={preset}
            onClick={() => onChange(preset)}
            disabled={isGenerating}
            className="px-3 py-1.5 rounded-full border border-black/5 bg-black/5 text-xs text-zinc-600 hover:bg-black hover:text-white transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            {preset}
          </button>
        ))}
      </div>

      <button
        onClick={onGenerate}
        disabled={!value.trim() || isGenerating}
        className={clsx(
          "w-full py-5 rounded-xl font-display italic text-lg tracking-widest flex items-center justify-center gap-3 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
          !value.trim() || isGenerating
            ? "bg-[#EAEAE5] text-zinc-400 cursor-not-allowed"
            : "bg-primary text-white hover:bg-[#3A4A38] shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
        )}
      >
        {isGenerating ? (
          <span className="animate-pulse motion-reduce:animate-none">Sketching Structure...</span>
        ) : (
          <>
            Render Vision <Send className="w-4 h-4 ml-2" aria-hidden="true" />
          </>
        )}
      </button>
    </div>
  );
};
