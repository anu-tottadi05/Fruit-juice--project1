/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { Eye, ChevronLeft, ChevronRight, X, Image as ImageIcon } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface GalleryItem {
  id: string;
  category: "fruits" | "prep" | "store" | "events" | "delivery";
  categoryLabel: string;
  title: string;
  image: string;
}

export default function PortfolioGallery() {
  const [selectedCategory, setSelectedCategory] = useState<"all" | "fruits" | "prep" | "store" | "events" | "delivery">("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { id: "all", label: "All Photos" },
    { id: "fruits", label: "Pure Fruits" },
    { id: "prep", label: "Cold Pressing" },
    { id: "store", label: "Juice Bar" },
    { id: "events", label: "Gatherings" },
    { id: "delivery", label: "Dispatch Fleet" },
  ];

  const galleryItems: GalleryItem[] = [
    {
      id: "gal-1",
      category: "fruits",
      categoryLabel: "Organic Fruits",
      title: "Harvest Gold Oranges & Berries",
      image: "https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "gal-2",
      category: "prep",
      categoryLabel: "Preparation",
      title: "Hygienic Slicing & Extraction Catalyst",
      image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "gal-3",
      category: "store",
      categoryLabel: "The Store",
      title: "Vibrant Slate Juice Bar Interior",
      image: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "gal-4",
      category: "events",
      categoryLabel: "Gatherings",
      title: "Organic Cocktail Catering Party",
      image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "gal-5",
      category: "delivery",
      categoryLabel: "Dispatch Fleet",
      title: "Chilled Temperature Insulated Delivery",
      image: "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "gal-6",
      category: "fruits",
      categoryLabel: "Organic Fruits",
      title: "Celery, Citrus & Apple Ingredients",
      image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80",
    },
  ];

  // Filters active collection in memory
  const filteredItems = useMemo(() => {
    return galleryItems.filter((item) =>
      selectedCategory === "all" ? true : item.category === selectedCategory
    );
  }, [selectedCategory]);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) =>
        prev === 0 ? filteredItems.length - 1 : (prev as number) - 1
      );
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) =>
        prev === filteredItems.length - 1 ? 0 : (prev as number) + 1
      );
    }
  };

  return (
    <section
      id="gallery"
      className="py-20 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 scroll-mt-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-600 dark:text-orange-400">Our Gallery</span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Immersion Into Our Cold Press Environment
          </h2>
          <div className="h-1.5 w-16 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto rounded-full" />
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Visual proof of our commitment. Take a direct inside tour of our hygienic kitchen, raw orchard supplies, premium store designs, and active events.
          </p>
        </div>

        {/* Gallery category tabs */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id as any);
                setLightboxIndex(null);
              }}
              className={`rounded-2xl px-4.5 py-2 text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-500/15"
                  : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/50 dark:border-slate-800"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Dynamic Bento Gallery Grid */}
        <AnimatePresence mode="popLayout animate-pulse">
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredItems.map((item, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                onClick={() => setLightboxIndex(idx)}
                className="group relative overflow-hidden rounded-3xl aspect-[1.25] bg-slate-100 shadow-xs hover:shadow-xl cursor-zoom-in border border-slate-200/40 dark:border-slate-800"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transform duration-500 group-hover:scale-105"
                />

                {/* Micro hovering glass overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-white">
                  <div className="flex items-center gap-1.5 text-orange-400 mb-1.5">
                    <Eye className="h-4 w-4" />
                    <span className="text-[10px] font-bold tracking-widest uppercase">Inspect Details</span>
                  </div>
                  <span className="text-[10px] text-slate-300 uppercase tracking-widest block font-medium">
                    {item.categoryLabel}
                  </span>
                  <h4 className="font-display font-black text-sm text-white leading-tight mt-0.5">
                    {item.title}
                  </h4>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Premium Immersive Lightbox Modal */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 p-4 md:p-8"
              onClick={() => setLightboxIndex(null)}
            >
              {/* Close trigger button */}
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-6 right-6 rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20 transition-all cursor-pointer"
              >
                <X className="h-6 w-6" />
              </button>

              {/* Prev Picture Navigation Arrow */}
              <button
                onClick={handlePrev}
                className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2.5 text-white hover:bg-white/25 transition-all cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-6 w-6 md:h-8 md:w-8" />
              </button>

              {/* Main content lightbox asset */}
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="max-w-4xl w-full flex flex-col items-center bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-white/5"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative w-full aspect-video bg-black flex items-center justify-center">
                  <img
                    src={filteredItems[lightboxIndex].image}
                    alt={filteredItems[lightboxIndex].title}
                    referrerPolicy="no-referrer"
                    className="max-h-[70vh] object-contain w-full"
                  />
                </div>

                {/* Info Overlay Box */}
                <div className="w-full bg-slate-900 p-6 flex items-center justify-between gap-6 border-t border-slate-800">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-orange-400 uppercase tracking-widest">
                      {filteredItems[lightboxIndex].categoryLabel}
                    </span>
                    <h3 className="font-display text-base font-extrabold text-white">
                      {filteredItems[lightboxIndex].title}
                    </h3>
                  </div>

                  <span className="shrink-0 font-display text-xs text-slate-400">
                    Pic {lightboxIndex + 1} / {filteredItems.length}
                  </span>
                </div>
              </motion.div>

              {/* Next Picture Navigation Arrow */}
              <button
                onClick={handleNext}
                className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2.5 text-white hover:bg-white/25 transition-all cursor-pointer"
                aria-label="Next image"
              >
                <ChevronRight className="h-6 w-6 md:h-8 md:w-8" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
