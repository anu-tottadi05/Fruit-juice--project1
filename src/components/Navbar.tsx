/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon, ShoppingBag, Search } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  openOrderNow: (itemName: string, price: string, category: "juice" | "service" | "package") => void;
  searchText: string;
  setSearchText: (text: string) => void;
}

export default function Navbar({
  isDarkMode,
  toggleDarkMode,
  openOrderNow,
  searchText,
  setSearchText,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [showSearchBox, setShowSearchBox] = useState(false);

  const navigationItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "products", label: "Products" },
    { id: "expertise", label: "Expertise" },
    { id: "gallery", label: "Gallery" },
    { id: "pricing", label: "Pricing" },
    { id: "faq", label: "FAQ" },
    { id: "contact", label: "Contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Simple active link detection
      let currentSection = "home";
      for (const item of navigationItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            currentSection = item.id;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavItemClick = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-white/85 dark:bg-slate-950/85 backdrop-blur-md shadow-lg border-b border-white/10"
          : "bg-transparent"
      }`}
      id="main-navigation"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative flex h-18 items-center justify-between">
          
          {/* Logo Brand */}
          <div className="flex shrink-0 items-center">
            <button
              onClick={() => handleNavItemClick("home")}
              className="flex items-center gap-2 font-display text-2xl font-black italic tracking-wider text-orange-600 dark:text-orange-500 cursor-pointer"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-tr from-orange-500 via-amber-400 to-emerald-400 shadow-md transform rotate-3 hover:rotate-12 transition-all">
                <span className="font-sans font-bold text-white not-italic text-lg">🍊</span>
              </div>
              <span className="font-display font-black text-slate-900 dark:text-white uppercase tracking-tight not-italic">
                Fruit <span className="text-orange-500">Juice</span>
              </span>
            </button>
          </div>

          {/* Desktop Navigation Items */}
          <div className="hidden lg:flex lg:items-center lg:space-x-1.5 xl:space-x-3">
            {navigationItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavItemClick(item.id)}
                className={`rounded-xl px-3.5 py-2 text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  activeSection === item.id
                    ? "bg-orange-500/10 text-orange-600 dark:text-orange-400"
                    : "text-slate-600 dark:text-slate-300 hover:text-orange-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Action Utilities (Search, Dark Toggle, Order CTA) */}
          <div className="hidden sm:flex sm:items-center sm:gap-3">
            {/* Search toggler bar */}
            <div className="relative flex items-center">
              <AnimatePresence>
                {showSearchBox && (
                  <motion.input
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 140, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    type="text"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    placeholder="Search juices..."
                    className="mr-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-2.5 py-1 text-xs text-slate-800 dark:text-white focus:outline-hidden focus:border-orange-500"
                  />
                )}
              </AnimatePresence>
              <button
                onClick={() => {
                  setShowSearchBox(!showSearchBox);
                  if (showSearchBox) setSearchText("");
                }}
                className="rounded-full p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
                title="Search Products"
              >
                <Search className="h-4 w-4" />
              </button>
            </div>

            {/* Dark Mode toggle button */}
            <button
              onClick={toggleDarkMode}
              className="rounded-full p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Toggle mode"
            >
              {isDarkMode ? <Sun className="h-4.5 w-4.5 text-amber-400" /> : <Moon className="h-4.5 w-4.5 text-slate-700" />}
            </button>

            {/* Sticky navbar Quick booking call to action button */}
            <button
              onClick={() => openOrderNow("Mixed Fruit Juice", "$4.99", "juice")}
              className="flex items-center gap-1.5 rounded-xl bg-orange-500 hover:bg-orange-600 px-4 py-2 font-display text-sm font-bold text-white shadow-md shadow-orange-500/10 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Order Now</span>
            </button>
          </div>

          {/* Right Mobile Section Controller */}
          <div className="flex items-center gap-1 sm:gap-2 lg:hidden">
            {/* Mode toggle for small screens too */}
            <button
              onClick={toggleDarkMode}
              className="rounded-full p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {isDarkMode ? <Sun className="h-4.5 w-4.5 text-amber-400" /> : <Moon className="h-4.5 w-4.5 text-slate-600" />}
            </button>

            {/* Hamburger menu */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-xl p-2.5 text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 focus:outline-hidden transition-colors cursor-pointer"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-5.5 w-5.5" /> : <Menu className="block h-5.5 w-5.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 shadow-xl overflow-hidden"
          >
            <div className="space-y-1.5 px-4 pt-2 pb-6">
              {/* Mobile search bar directly visible */}
              <div className="relative mb-3.5 flex items-center bg-slate-50 dark:bg-slate-950 rounded-xl px-2.5 py-1.5 border border-slate-200 dark:border-slate-800">
                <Search className="h-4 w-4 text-slate-400 mr-2" />
                <input
                  type="text"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Query juices or services..."
                  className="w-full bg-transparent text-sm text-slate-800 dark:text-white focus:outline-hidden"
                />
              </div>

              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavItemClick(item.id)}
                  className={`block w-full text-left rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
                    activeSection === item.id
                      ? "bg-orange-500 text-white font-bold"
                      : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                >
                  {item.label}
                </button>
              ))}

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 mt-3">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    openOrderNow("Orange Juice", "$3.49", "juice");
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 py-3 font-display font-bold text-white shadow-md shadow-orange-500/10 cursor-pointer"
                >
                  <ShoppingBag className="h-4.5 w-4.5" />
                  <span>Order Now</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
