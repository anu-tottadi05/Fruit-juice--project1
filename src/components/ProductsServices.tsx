/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from "react";
import { Search, Filter, ShoppingBag, Star, RefreshCw, Layers, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Product } from "../types";

interface ProductsServicesProps {
  openOrderNow: (itemName: string, price: string, category: "juice" | "service" | "package") => void;
  searchText: string;
  setSearchText: (text: string) => void;
}

export default function ProductsServices({
  openOrderNow,
  searchText,
  setSearchText,
}: ProductsServicesProps) {
  const [selectedFilter, setSelectedFilter] = useState<"all" | "juice" | "service">("all");

  // Premium database of fresh juices and bespoke services
  const itemsList: Product[] = [
    {
      id: "juice-orange",
      name: "Orange Juice",
      description: "100% cold-pressed valencia oranges. Packed with active enzymes and maximum daily immune Vitamin C booster.",
      price: "$3.49",
      category: "juice",
      image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=600&q=80",
      rating: 4.9,
      tags: ["Vitamin C Booster", "100% Valencia", "Fresh Pressed"],
      isBestSeller: true,
    },
    {
      id: "juice-apple",
      name: "Apple Juice",
      description: "Crispy cold-pressed fuji apples accented with a squeeze of fresh ginger for clean digestive goodness.",
      price: "$3.99",
      category: "juice",
      image: "https://images.unsplash.com/photo-1611784728558-6c7d9b409cdf?auto=format&fit=crop&w=600&q=80",
      rating: 4.8,
      tags: ["High Fiber", "Crisp Fuji", "Ginger Hint"],
    },
    {
      id: "juice-mango",
      name: "Mango Juice",
      description: "Rich premium Honey mangoes blended into a luxurious velvety chilled nectar. Heart-healthy and highly satisfying.",
      price: "$4.49",
      category: "juice",
      image: "https://images.unsplash.com/photo-1534080391025-a77af6eb21a7?auto=format&fit=crop&w=600&q=80",
      rating: 5.0,
      tags: ["Tropical Sweet", "Rich Pulp", "Favorite"],
      isBestSeller: true,
    },
    {
      id: "juice-watermelon",
      name: "Watermelon Juice",
      description: "Incredibly refreshing seedless watermelon cold-brew infused with real mint sprigs. The ultimate summer hydrator.",
      price: "$3.29",
      category: "juice",
      image: "https://images.unsplash.com/photo-1582286378513-461355b61af6?auto=format&fit=crop&w=600&q=80",
      rating: 4.7,
      tags: ["Super Hydration", "Mint Infusion", "Zero Sugar Added"],
    },
    {
      id: "juice-pineapple",
      name: "Pineapple Juice",
      description: "Vibrant golden pineapples pressed to retain raw bromelain enzymes which heavily aids digestive immunity.",
      price: "$3.79",
      category: "juice",
      image: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&w=600&q=80",
      rating: 4.9,
      tags: ["Digestive Enzyme", "Golden Fruit", "Crisp Zing"],
    },
    {
      id: "juice-mixed",
      name: "Mixed Fruit Juice",
      description: "Stunning synergy of pomegranate, red apple, sweet orange, kiwi, and mountain berries. A full spectrum antioxidant punch.",
      price: "$4.99",
      category: "juice",
      image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=600&q=80",
      rating: 5.0,
      tags: ["Antioxidant Rich", "Multivitamin", "Berry Squeeze"],
      isBestSeller: true,
    },
    // Services
    {
      id: "service-bulk",
      name: "Bulk Orders",
      description: "Order curated juice selections in crates for gyms, fitness facilities, health hubs, or school programs with special discounts.",
      price: "$99.00 / crate",
      category: "service",
      image: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=600&q=80",
      rating: 4.8,
      tags: ["Gyms & Spas", "Wholesale Price", "Custom Bottling"],
    },
    {
      id: "service-catering",
      name: "Event Catering",
      description: "Fully staffed luxury fruit juice bars at your weddings, birthdays, or family coordinates with live personalized blending menus.",
      price: "$499.00 / event",
      category: "service",
      image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=600&q=80",
      rating: 5.0,
      tags: ["Live Mixology", "Bespoke Menus", "Professional Staff"],
      isBestSeller: true,
    },
    {
      id: "service-corporate",
      name: "Corporate Supply",
      description: "Energize your labor force with weekly subscription models delivering assorted cold-pressed fruit bottles directly to corporate breakrooms.",
      price: "$199.00 / week",
      category: "service",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80",
      rating: 4.9,
      tags: ["Office Health", "Tax Deductible", "Weekly Rotation"],
    },
    {
      id: "service-home",
      name: "Home Delivery",
      description: "Daily contactless morning drop service of chilled organic smoothies & juices. Set schedule, pause anytime via portal.",
      price: "$39.00 / month",
      category: "service",
      image: "https://images.unsplash.com/photo-1585759827590-7243c68e409e?auto=format&fit=crop&w=600&q=80",
      rating: 4.9,
      tags: ["Contractless Drop", "Subscribed Freshness", "Eco Bags"],
    },
    {
      id: "service-custom",
      name: "Custom Juice Packages",
      description: "Work back-to-back with our experienced health nutritionists to draft tailor-made calorie specific detox plans.",
      price: "Custom Estimate",
      category: "service",
      image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80",
      rating: 5.0,
      tags: ["Dietitian Choice", "Sugar Balanced", "Detox Solutions"],
    },
  ];

  // Perform filtering & search queries in memory
  const filteredItems = useMemo(() => {
    return itemsList.filter((item) => {
      const matchCategory =
        selectedFilter === "all" ? true : item.category === selectedFilter;
      const matchSearch =
        item.name.toLowerCase().includes(searchText.toLowerCase()) ||
        item.description.toLowerCase().includes(searchText.toLowerCase()) ||
        item.tags.some((t) => t.toLowerCase().includes(searchText.toLowerCase()));
      return matchCategory && matchSearch;
    });
  }, [selectedFilter, searchText]);

  return (
    <section
      id="products"
      className="py-20 bg-slate-50 dark:bg-slate-950 scroll-mt-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-600 dark:text-orange-400">Our Catalog</span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Delicious Flavors & Custom Squeeze Solutions
          </h2>
          <div className="h-1.5 w-16 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto rounded-full" />
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Whether looking for an eye-opening breakfast drink or premium catering services for 500 colleagues, click below to place your order.
          </p>
        </div>

        {/* Search and Filters Hub */}
        <div className="mb-10 flex flex-col md:flex-row gap-4 items-center justify-between bg-white dark:bg-slate-900/60 p-4 rounded-3xl shadow-xs border border-slate-200/55 dark:border-slate-800">
          
          {/* Quick Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            <button
              onClick={() => setSelectedFilter("all")}
              className={`rounded-2xl px-5 py-2.5 text-xs font-bold transition-all cursor-pointer ${
                selectedFilter === "all"
                  ? "bg-orange-500 text-white shadow-md shadow-orange-500/20"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              All Offerings
            </button>
            <button
              onClick={() => setSelectedFilter("juice")}
              className={`rounded-2xl px-5 py-2.5 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                selectedFilter === "juice"
                  ? "bg-orange-500 text-white shadow-md shadow-orange-500/20"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              <span>🍊 Fresh Juices</span>
            </button>
            <button
              onClick={() => setSelectedFilter("service")}
              className={`rounded-2xl px-5 py-2.5 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                selectedFilter === "service"
                  ? "bg-orange-500 text-white shadow-md shadow-orange-500/20"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              <span>💼 Specialty Services</span>
            </button>
          </div>

          {/* Integrated Search Box inside category bar */}
          <div className="relative w-full md:w-80 flex items-center">
            <Search className="absolute left-3.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Filter by name, tags, flavor..."
              className="w-full rounded-2xl border border-slate-200/80 bg-slate-50 dark:bg-slate-950 dark:border-slate-850 px-10 py-2.5 text-xs text-slate-800 dark:text-white focus:outline-hidden focus:border-orange-500"
            />
            {searchText && (
              <button
                onClick={() => setSearchText("")}
                className="absolute right-3.5 text-xs text-slate-400 hover:text-slate-600 font-bold"
              >
                Clear
              </button>
            )}
          </div>

        </div>

        {/* Dynamic Search result descriptor */}
        {searchText && (
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-6">
            Showing {filteredItems.length} match{filteredItems.length === 1 ? "" : "es"} for query: "{searchText}"
          </p>
        )}

        {/* Interactive Products Grid utilizing motion layout */}
        <AnimatePresence mode="popLayout">
          {filteredItems.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredItems.map((item) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={item.id}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-white dark:bg-slate-900 shadow-xs hover:shadow-xl hover:-translate-y-1 border border-slate-200/50 dark:border-slate-800/80 transition-all duration-300"
                >
                  
                  {/* Top card Header featuring picture */}
                  <div className="relative overflow-hidden aspect-[4/3] bg-slate-100">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* Floating pill overlays */}
                    <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                      {item.isBestSeller && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-orange-500 px-2.5 py-1 text-[10px] font-extrabold text-white shadow-xs">
                          <Sparkles className="h-3 w-3 animate-pulse" />
                          <span>BEST SELLER</span>
                        </span>
                      )}
                      <span className="inline-flex self-start rounded-full bg-slate-900/70 border border-white/20 backdrop-blur-xs px-2.5 py-1 text-[10px] font-bold text-white capitalize">
                        {item.category === "juice" ? "🍊 Juice" : "💼 Service"}
                      </span>
                    </div>

                    <div className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-xs px-2.5 py-1.5 text-xs font-bold text-slate-800 dark:text-amber-400 shadow-xs">
                      <Star className="h-3.5 w-3.5 fill-amber-400 stroke-amber-400" />
                      <span>{item.rating.toFixed(1)}</span>
                    </div>
                  </div>

                  {/* Pricing / Details Information */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex flex-wrap gap-1">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="bg-slate-50 dark:bg-slate-800/60 text-slate-400 dark:text-slate-500 text-[9px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-md"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white group-hover:text-orange-500 transition-colors">
                        {item.name}
                      </h3>

                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Footer Row */}
                    <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase tracking-widest block font-medium">Estimated cost</span>
                        <span className="font-display text-base font-extrabold text-slate-950 dark:text-white">
                          {item.price}
                        </span>
                      </div>

                      <button
                        onClick={() => openOrderNow(item.name, item.price, item.category as "juice" | "service")}
                        className="flex items-center gap-1.5 rounded-xl bg-orange-500 dark:bg-orange-600 hover:from-orange-500 hover:to-amber-500 hover:scale-[1.02] px-4.5 py-2.5 font-display text-xs font-extrabold text-white shadow-xs hover:shadow-md hover:shadow-orange-500/20 active:scale-95 transition-all cursor-pointer"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" />
                        <span>Order Now</span>
                      </button>
                    </div>
                  </div>

                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 px-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800"
            >
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                No juices or services match your current parameters.
              </p>
              <button
                onClick={() => {
                  setSelectedFilter("all");
                  setSearchText("");
                }}
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-orange-500 px-4 py-2 text-xs font-bold text-white shadow-xs"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Reset Filters</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
