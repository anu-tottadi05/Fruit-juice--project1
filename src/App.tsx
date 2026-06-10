/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { ArrowUp, Sparkles, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutUs from "./components/AboutUs";
import ProductsServices from "./components/ProductsServices";
import OurExpertise from "./components/OurExpertise";
import PortfolioGallery from "./components/PortfolioGallery";
import WhyUs from "./components/WhyUs";
import TeamSection from "./components/TeamSection";
import PricingSection from "./components/PricingSection";
import FAQSection from "./components/FAQSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import OrderModal from "./components/OrderModal";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [searchText, setSearchText] = useState("");

  // Booking details popup states
  const [isOrderOpen, setIsOrderOpen] = useState(false);
  const [orderItem, setOrderItem] = useState<string | null>(null);
  const [orderPrice, setOrderPrice] = useState<string | null>(null);
  const [orderCategory, setOrderCategory] = useState<"juice" | "service" | "package" | null>(null);

  // Load theme and show startup animation
  useEffect(() => {
    const savedTheme = localStorage.getItem("juice-theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    
    if (savedTheme === "dark" || (!savedTheme && systemPrefersDark)) {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove("dark");
    }

    // Snappy modern preloading sequence
    const loaderTimer = setTimeout(() => {
      setIsLoading(false);
    }, 1250);

    return () => clearTimeout(loaderTimer);
  }, []);

  // Monitor scrolling threshold for back-to-top trigger
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Responsive theme switcher
  const toggleDarkMode = () => {
    setIsDarkMode((prev) => {
      const newVal = !prev;
      if (newVal) {
        document.documentElement.classList.add("dark");
        localStorage.setItem("juice-theme", "dark");
      } else {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("juice-theme", "light");
      }
      return newVal;
    });
  };

  // Scroll navigation helper with proper offsets
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80; // height of sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  // Triggers booking modal
  const openOrderNow = (
    itemName: string,
    price: string,
    category: "juice" | "service" | "package"
  ) => {
    setOrderItem(itemName);
    setOrderPrice(price);
    setOrderCategory(category);
    setIsOrderOpen(true);
  };

  return (
    <div className={`min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300 font-sans`}>
      
      {/* 1. Loading Startup Animation */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white dark:bg-slate-950"
          >
            {/* Pulsing fruit logo bubble */}
            <motion.div
              animate={{ scale: [1, 1.12, 1], rotate: [0, 6, -6, 0] }}
              transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
              className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-tr from-orange-500 via-amber-400 to-emerald-400 shadow-xl text-4xl"
            >
              🍊
            </motion.div>
            
            <motion.h2
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mt-4 font-display text-2xl font-black uppercase tracking-widest text-slate-900 dark:text-white"
            >
              Fruit <span className="text-orange-500">Juice</span>
            </motion.h2>

            <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest font-semibold mt-2">
              Freshness in Every Single Sip
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Pages Content Frame */}
      {!isLoading && (
        <div className="flex flex-col relative">
          
          {/* Responsive Header navbar */}
          <Navbar
            isDarkMode={isDarkMode}
            toggleDarkMode={toggleDarkMode}
            openOrderNow={openOrderNow}
            searchText={searchText}
            setSearchText={setSearchText}
          />

          {/* Interactive Sections Assembly */}
          <main className="flex-1">
            <Hero openOrderNow={openOrderNow} scrollToSection={scrollToSection} />
            <AboutUs />
            <ProductsServices openOrderNow={openOrderNow} searchText={searchText} setSearchText={setSearchText} />
            <OurExpertise />
            <PortfolioGallery />
            <WhyUs />
            <TeamSection />
            <PricingSection openOrderNow={openOrderNow} />
            <FAQSection />
            <ContactSection />
          </main>

          {/* Site footer */}
          <Footer scrollToSection={scrollToSection} />

          {/* Booking Modal Popup Window */}
          <OrderModal
            isOpen={isOrderOpen}
            onClose={() => setIsOrderOpen(false)}
            initialItem={orderItem}
            itemPrice={orderPrice}
            category={orderCategory}
          />

          {/* Floating Utilities Column */}
          <div className="fixed bottom-6 right-6 z-30 flex flex-col gap-3">
            
            {/* A. Floating WhatsApp Shortcut Indicator */}
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              onClick={() => {
                const text = encodeURIComponent("Hello Fruit Juice! 🍏 Squeeze me a fresh bottle please!");
                window.open(`https://wa.me/15550199?text=${text}`, "_blank");
              }}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-emerald-500/20 hover:scale-[1.1] active:scale-95 transition-all cursor-pointer border border-[#20ba59]"
              title="Speak with instant chat concierge"
            >
              <svg
                className="h-6 w-6 fill-current"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.1 1.452 4.767 1.453 5.4 0 9.792-4.393 9.795-9.798.002-2.618-1.012-5.08-2.859-6.93C16.425 2.03 13.965 1.017 11.36 1.017c-5.403 0-9.8 4.394-9.803 9.797-.001 2.09.547 4.137 1.588 5.922L2.146 21.8l5.228-1.371z" />
              </svg>
            </motion.button>

            {/* B. Floating Back-to-Top Button */}
            <AnimatePresence>
              {showScrollTop && (
                <motion.button
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-500 text-white shadow-lg shadow-orange-500/20 hover:scale-[1.1] active:scale-95 transition-all cursor-pointer border border-orange-400/20"
                  title="Scroll to Top"
                >
                  <ArrowUp className="h-5 w-5" />
                </motion.button>
              )}
            </AnimatePresence>

          </div>

        </div>
      )}

    </div>
  );
}

