import { useState, useMemo, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";

export type View = "home" | "generator" | "rent" | "demo";

// Hoist link structure outside component to prevent recreation
const createLinks = (handleNav: (target: string, view: View) => void) => [
  {
    name: "About",
    href: "#about",
    action: () => handleNav("#about", "home"),
  },
  {
    name: "Features",
    href: "#services",
    action: () => handleNav("#services", "home"),
  },
  {
    name: "Rent Check",
    href: "#rent-check",
    action: () => handleNav("#rent-check", "rent"),
  },
  {
    name: "Widgets Demo",
    href: "#style-cards",
    action: () => handleNav("#style-cards", "demo"),
  },
  {
    name: "Contact",
    href: "#contact",
    action: () => handleNav("#contact", "home"),
  },
];

export const Navigation = ({
  onNavigate,
}: {
  onNavigate: (view: View) => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const scrolling = useRef<number | undefined>(undefined);

  // Helper to handle navigation
  const handleNav = useCallback((target: string, view: View) => {
    onNavigate(view);
    setIsOpen(false);
    // The logo also takes you back up when you are already on the home page
    if (target === "#" && document.querySelector("#hero")) window.scrollTo({ top: 0, behavior: "smooth" });
    clearInterval(scrolling.current);
    if (target === "#") return;
    // Sections above the target can load late and push it down, and another page has to fade
    // out first. So each time the page stands still in the wrong place, scroll there again.
    const behavior = document.querySelector(target) ? "smooth" : "instant";
    let last = NaN;
    let settled = 0;
    let tries = 0;
    scrolling.current = window.setInterval(() => {
      const element = document.querySelector(target);
      const top = element?.getBoundingClientRect().top ?? NaN;
      settled = Math.abs(top) < 80 ? settled + 1 : 0;
      if (element && settled === 0 && (tries === 0 || top === last || Number.isNaN(last))) {
        element.scrollIntoView({ behavior });
      }
      last = top;
      if (settled === 5 || ++tries === 50) clearInterval(scrolling.current);
    }, 100);
  }, [onNavigate]);

  const links = useMemo(() => createLinks(handleNav), [handleNav]);

  return (
    <>
      <div className="fixed top-6 left-0 w-full z-50 flex justify-center pointer-events-none">
        <nav className="w-auto min-w-[320px] bg-white/60 backdrop-blur-xl border border-primary/10 rounded-full shadow-lg pointer-events-auto transition-all duration-300 px-2 py-2">
          <div className="flex items-center gap-1">
            {/* Logo */}
            <motion.button
              type="button"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 cursor-pointer pr-4 pl-4 border-r border-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-full"
              onClick={() => handleNav("#", "home")}
              aria-label="Go to home page"
            >
              <img
                src="/LawnScape-Logo-Transparent.png"
                alt="LawnScape"
                width={40}
                height={40}
                className="h-10 w-auto object-contain"
              />
            </motion.button>

            {/* Desktop Links */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="hidden md:flex items-center"
            >
              {links.map((link) => (
                <button
                  key={link.name}
                  onClick={link.action}
                  className="px-5 py-2 text-sm font-medium font-body text-zinc-600 hover:text-primary hover:bg-primary/5 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  {link.name}
                </button>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="pl-2 hidden md:block"
            >
              <button
                onClick={() => handleNav("#", "generator")}
                className="px-5 py-2 text-sm font-medium font-body bg-primary text-[#F4F4F0] rounded-full hover:bg-primary/90 transition-colors shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Get Started
              </button>
            </motion.div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              className="md:hidden text-primary p-3 ml-auto rounded-full hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              {isOpen ? (
                <Icon icon="solar:close-circle-linear" className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Icon icon="solar:hamburger-menu-linear" className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 w-[90%] max-w-[320px] z-40 bg-white/90 backdrop-blur-xl border border-primary/10 rounded-2xl p-4 shadow-2xl md:hidden overflow-hidden overscroll-contain"
          >
            <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
              {links.map((link) => (
                <button
                  key={link.name}
                  onClick={link.action}
                  className="w-full text-center py-3 text-lg font-display text-zinc-600 hover:text-primary hover:bg-primary/5 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  {link.name}
                </button>
              ))}
              <div className="h-px bg-primary/10 my-2" aria-hidden="true" />
              <button
                onClick={() => handleNav("#", "generator")}
                className="w-full text-center py-3 text-lg font-display bg-primary text-[#F4F4F0] rounded-lg hover:bg-primary/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Get Started
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
