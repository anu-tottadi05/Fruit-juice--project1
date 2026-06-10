/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShoppingBag, ArrowRight, Heart, Sparkles, Award } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  openOrderNow: (itemName: string, price: string, category: "juice" | "service" | "package") => void;
  scrollToSection: (id: string) => void;
}

export default function Hero({ openOrderNow, scrollToSection }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-gradient-to-b from-orange-50/40 via-white to-orange-50/10 dark:from-slate-950 dark:via-slate-900/60 dark:to-slate-950"
    >
      {/* Decorative Floating Fluid Blobs in Background */}
      <div className="absolute inset-x-0 top-0 -z-10 flex justify-between px-10 opacity-30 dark:opacity-10 pointer-events-none">
        <div className="w-[300px] h-[300px] rounded-full bg-orange-400 blur-3xl animate-pulse" style={{ animationDuration: '6s' }} />
        <div className="w-[400px] h-[400px] rounded-full bg-emerald-300 blur-3xl animate-pulse" style={{ animationDuration: '9s' }} />
        <div className="w-[250px] h-[250px] rounded-full bg-amber-300 blur-3xl animate-pulse" style={{ animationDuration: '7s' }} />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-20 w-full relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Block */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            {/* Organic Premium Badge */}
            <motion.div
              initial={{ y: -15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full bg-orange-100 dark:bg-orange-950/65 px-4 py-1.5 border border-orange-200/50 dark:border-orange-900/40 shadow-xs"
            >
              <Sparkles className="h-4 w-4 text-orange-600 dark:text-orange-400 animate-spin" style={{ animationDuration: '4s' }} />
              <span className="text-xs font-bold uppercase tracking-wider text-orange-700 dark:text-orange-400">
                100% Fresh & Healthy Juice
              </span>
            </motion.div>

            {/* Tagline & Slogan Header */}
            <motion.div
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="space-y-3"
            >
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
                Freshness in <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-amber-500 to-emerald-500">
                  Every Single Sip
                </span>
              </h1>
              <p className="font-serif text-lg italic text-slate-500 dark:text-emerald-400/80">
                Sourced from farms, squeezed with hygiene, loved by health enthusiasts.
              </p>
            </motion.div>

            {/* Introductory Statement */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-base text-slate-600 dark:text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              We craft pure, cold-pressed premium juices packing real enzymes, pristine mineral arrays, and authentic natural taste. Zero added sugar, zero artificial preservatives — just raw pure energy bottled for your active lifestyle.
            </motion.p>

            {/* CTA Option Buttons */}
            <motion.div
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                onClick={() => openOrderNow("Mixed Fruit Juice Best Seller", "$4.99", "juice")}
                className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 px-8 py-4 font-display font-bold text-white shadow-lg shadow-orange-500/20 hover:scale-[1.03] active:scale-[0.97] transition-all cursor-pointer"
              >
                <ShoppingBag className="h-5 w-5" />
                <span>Order Fresh Juice</span>
              </button>

              <button
                onClick={() => scrollToSection("contact")}
                className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-2xl bg-white dark:bg-slate-900 px-8 py-4 font-display font-bold text-slate-800 dark:text-slate-100 shadow-md border border-slate-200/60 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/80 hover:scale-[1.03] active:scale-[0.97] transition-all cursor-pointer"
              >
                <span>Contact Us</span>
                <ArrowRight className="h-4.5 w-4.5 text-slate-500 dark:text-slate-400" />
              </button>
            </motion.div>

            {/* Quick Hero Banner Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-200/70 dark:border-slate-850 max-w-md mx-auto lg:mx-0"
            >
              <div className="flex flex-col">
                <span className="font-display text-2xl font-extrabold text-orange-600 dark:text-orange-400">100%</span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Natural Organic</span>
              </div>
              <div className="flex flex-col border-x border-slate-200/80 dark:border-slate-800 px-4">
                <span className="font-display text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">0%</span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Preservatives</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-2xl font-extrabold text-amber-600 dark:text-amber-400">12k+</span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Happy Orders</span>
              </div>
            </motion.div>

          </div>

          {/* Right Image Container Block */}
          <div className="lg:col-span-5 relative flex justify-center">
            
            {/* Visual Glass Ring surrounding image */}
            <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-orange-400/20 to-lime-400/10 blur-xl opacity-80 animate-pulse pointer-events-none" style={{ animationDuration: '8s' }} />

            {/* Floating Fruit Elements for playful delight */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-6 -left-4 z-10 hidden sm:flex h-12 w-12 items-center justify-center rounded-2xl bg-white dark:bg-slate-800 shadow-md p-2 text-2xl text-center border border-slate-100 dark:border-slate-700"
            >
              🍊
            </motion.div>

            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-6 -right-3 z-10 hidden sm:flex h-12 w-12 items-center justify-center rounded-2xl bg-white dark:bg-slate-800 shadow-md p-2 text-2xl text-center border border-slate-100 dark:border-slate-700"
            >
              🍉
            </motion.div>

            <motion.div
              animate={{ scale: [1, 1.1, 1], rotate: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="absolute -bottom-4 left-6 z-10 hidden sm:flex items-center gap-1.5 rounded-full bg-emerald-500 px-3.5 py-1.5 font-display text-xs font-bold text-white shadow-lg shadow-emerald-500/10 border border-emerald-400/40"
            >
              <Heart className="h-3 w-3 fill-white" />
              <span>Nutrition Certified</span>
            </motion.div>

            {/* Main Interactive Product Image */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7 }}
              className="relative w-full max-w-[420px] aspect-square rounded-[40px] overflow-hidden border-8 border-white/80 dark:border-slate-850 shadow-2xl bg-slate-100"
            >
              <img
                src="https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=80"
                alt="Cold pressed fresh orange juice bottles and raw citrus ingredients"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
