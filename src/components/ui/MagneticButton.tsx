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
