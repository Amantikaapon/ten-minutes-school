import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  BookOpen,
  Sparkles,
  Library,
} from "lucide-react";
import WebLogo from "./WebLogo";

const navItems = [
  {
    label: "Class 5-12",
    href: "#class-5-12",
    children: [
      { label: "HSC Batch", href: "#hsc-batch" },
      { label: "Class 11", href: "#class-11" },
      { label: "SSC Batch", href: "#ssc-batch" },
      { label: "Class 9", href: "#class-9" },
      { label: "Class 8", href: "#class-8" },
      { label: "Class 7", href: "#class-7" },
      { label: "Class 6", href: "#class-6" },
      { label: "Class 5", href: "#class-5" },
    ],
  },
  { label: "English", href: "#english" },
  { label: "Store", href: "#store" },
  {
    label: "Others",
    href: "#others",
    children: [
      { label: "Skills", href: "#skills", icon: Sparkles },
      { label: "Free Courses", href: "#free-courses", icon: BookOpen },
      { label: "Book Store", href: "#book-store", icon: Library },
    ],
  },
];

function Navbar({ onLoginClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDesktopMenu, setOpenDesktopMenu] = useState(null);
  const [openMobileMenu, setOpenMobileMenu] = useState({});
  const navRef = useRef(null);
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDesktopMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleMobileSubmenu = (label) => {
    setOpenMobileMenu((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-xl border-b border-slate-200/70 shadow-sm shadow-slate-100"
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <WebLogo/>
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const hasDropdown = Boolean(item.children?.length);
              const isOpen = openDesktopMenu === item.label;

              if (!hasDropdown) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-1 px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-linear-to-r hover:from-[#bde0fe]/40 hover:to-[#ffc8dd]/30 transition-all"
                  >
                    {item.label}
                  </a>
                );
              }

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDesktopMenu(item.label)}
                  onMouseLeave={() => setOpenDesktopMenu(null)}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDesktopMenu((prev) =>
                        prev === item.label ? null : item.label
                      )
                    }
                    aria-expanded={isOpen}
                    className="flex items-center gap-1 px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-linear-to-r hover:from-[#bde0fe]/40 hover:to-[#ffc8dd]/30 transition-all cursor-pointer"
                  >
                    {item.label}
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-slate-700" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.16, ease: "easeOut" }}
                        className={`absolute left-0 top-full pt-2 ${
                          item.children.length > 4 ? "w-64" : "w-52"
                        }`}
                      >
                        <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl shadow-slate-200/80 border border-slate-200/80 p-2">
                          <div
                            className={
                              item.children.length > 4
                                ? "grid grid-cols-2 gap-1"
                                : "flex flex-col gap-1"
                            }
                          >
                            {item.children.map((child) => {
                              const Icon = child.icon;
                              return (
                                <a
                                  key={child.label}
                                  href={child.href}
                                  onClick={() => setOpenDesktopMenu(null)}
                                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-linear-to-r hover:from-[#bde0fe]/45 hover:to-[#ffc8dd]/35 transition-colors"
                                >
                                  {Icon && (
                                    <Icon className="w-4 h-4 text-slate-500 shrink-0" />
                                  )}
                                  <span>{child.label}</span>
                                </a>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onLoginClick}
              className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-xl shadow-md shadow-slate-900/15 flex items-center gap-2 transition-colors cursor-pointer"
            >
              Login
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-white/95 backdrop-blur-xl border-b border-slate-200/70"
          >
            <div className="px-4 pt-2 pb-5 space-y-1.5">
              {navItems.map((item) => {
                const hasDropdown = Boolean(item.children?.length);
                const isExpanded = Boolean(openMobileMenu[item.label]);

                if (!hasDropdown) {
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-linear-to-r hover:from-[#bde0fe]/35 hover:to-[#ffc8dd]/25 transition-all"
                    >
                      {item.label}
                    </a>
                  );
                }

                return (
                  <div key={item.label} className="space-y-1">
                    <button
                      type="button"
                      onClick={() => toggleMobileSubmenu(item.label)}
                      aria-expanded={isExpanded}
                      className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-linear-to-r hover:from-[#bde0fe]/35 hover:to-[#ffc8dd]/25 transition-all cursor-pointer"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.18 }}
                          className="overflow-hidden pl-4 pr-2 space-y-1"
                        >
                          {item.children.map((child) => {
                            const Icon = child.icon;
                            return (
                              <a
                                key={child.label}
                                href={child.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 transition-colors"
                              >
                                {Icon && (
                                  <Icon className="w-4 h-4 text-slate-400 shrink-0" />
                                )}
                                <span>{child.label}</span>
                              </a>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              <div className="pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onLoginClick?.();
                  }}
                  className="w-full py-3 px-4 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-xl shadow-md flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  Login
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;