/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import { Check, Star, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { PricingPackage } from "../types";

interface PricingSectionProps {
  openOrderNow: (itemName: string, price: string, category: "juice" | "service" | "package") => void;
}

export default function PricingSection({ openOrderNow }: PricingSectionProps) {
  const plans: PricingPackage[] = [
    {
      id: "price-basic",
      name: "Basic Package",
      price: "$19.99",
      period: "/ week",
      description: "Wonderful starting selection for individuals looking to boost their breakfast nutrition.",
      features: [
        "6 Assorted cold-pressed bottles",
        "Twice-weekly standard delivery",
        "Standard eco thermos included",
        "Includes Orange, Apple, and Watermelon juices",
        "Guaranteed 3-day freshness shelf-life",
      ],
      badge: "Healthy Start",
    },
    {
      id: "price-standard",
      name: "Standard Package",
      price: "$39.99",
      period: "/ week",
      description: "Perfect for active couples, fitness lovers, or health-conscious households.",
      features: [
        "14 Curated custom juice bottles",
        "Daily morning cold-chain delivery",
        "Access to weekly seasonal exotic flavors",
        "1x Complimentary nutritionist chat session",
        "Glass-bottle sustainable return program",
        "10% Off any additional bulk event crates",
      ],
      badge: "Most Popular Choice",
      popular: true,
    },
    {
      id: "price-premium",
      name: "Premium Package",
      price: "$79.99",
      period: "/ week",
      description: "Complete metabolic detoxification program structured under nutritionist guidance.",
      features: [
        "30 Custom cold-squeezed bottles",
        "Twice-daily express cold deliveries",
        "Full bespoke vegetable-fruit macro matching",
        "4x Dedicated nutritionist consulting blocks",
        "Included biological superfood boosters",
        "24/7 Premium customer priority line",
      ],
      badge: "Metabolic Mastery",
    },
  ];

  return (
    <section
      id="pricing"
      className="py-20 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 scroll-mt-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">Subscription Plans</span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Simple, Flexible Freshness Tiers
          </h2>
          <div className="h-1.5 w-16 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto rounded-full" />
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            No lock-in contracts. Switch plan, pause deliveries, or cancel anytime via our simple portal system. Squeezed raw and sent frosty cold.
          </p>
        </div>

        {/* Pricing Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                plan.popular
                  ? "bg-white dark:bg-slate-900 border-2 border-orange-500 shadow-xl shadow-orange-500/5 -translate-y-2 lg:-translate-y-4"
                  : "bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 shadow-xs hover:shadow-lg hover:-translate-y-1"
              }`}
            >
              {/* Highlight badge overlay */}
              {plan.badge && (
                <div className="absolute -top-3.5 left-6">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1 text-[10px] font-extrabold tracking-wider uppercase text-white shadow-md ${
                      plan.popular
                        ? "bg-gradient-to-r from-orange-500 to-amber-500 shadow-orange-500/10"
                        : "bg-slate-800 dark:bg-slate-750"
                    }`}
                  >
                    {plan.popular && <Sparkles className="h-3 w-3" />}
                    <span>{plan.badge}</span>
                  </span>
                </div>
              )}

              {/* Header block */}
              <div className="space-y-4 pt-2">
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  {plan.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed min-h-[48px]">
                  {plan.description}
                </p>

                {/* Price block */}
                <div className="flex items-baseline gap-1">
                  <span className="font-display text-4xl font-black text-slate-900 dark:text-white">
                    {plan.price}
                  </span>
                  <span className="text-sm font-semibold text-slate-400 dark:text-slate-500">
                    {plan.period}
                  </span>
                </div>
              </div>

              {/* Features List Section */}
              <div className="border-t border-slate-100 dark:border-slate-800 my-6 pt-6 flex-1">
                <h4 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4">
                  What's included in plan
                </h4>
                
                <ul className="space-y-3">
                  {plan.features.map((feat, index) => (
                    <li key={index} className="flex items-start gap-2.5">
                      <div className="shrink-0 rounded-full bg-emerald-50 dark:bg-emerald-950 p-1 text-emerald-600 dark:text-emerald-400 mt-0.5">
                        <Check className="h-3 w-3 stroke-[3px]" />
                      </div>
                      <span className="text-xs text-slate-600 dark:text-slate-350 leading-relaxed">
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Order/Subscribe CTA button */}
              <button
                onClick={() => openOrderNow(plan.name, plan.price, "package")}
                className={`w-full text-center py-3.5 rounded-2xl font-display text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                  plan.popular
                    ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/25 hover:scale-[1.02] active:scale-[0.98]"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 hover:scale-[1.02] active:scale-[0.98]"
                }`}
              >
                Subscribe {plan.name.split(" ")[0]}
              </button>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
