/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { ChevronDown, ChevronUp, HelpCircle, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { FAQ } from "../types";

export default function FAQSection() {
  const [expandedId, setExpandedId] = useState<string | null>("faq-freshness");
  const [selectedCat, setSelectedCat] = useState<"all" | "freshness" | "delivery" | "bulk" | "payments" | "custom">("all");

  const faqs: FAQ[] = [
    {
      id: "faq-delivery",
      category: "delivery",
      question: "How fast does delivery arrive, and how is it kept cold?",
      answer: "We dispatch all juices in temperature-insulated cold chambers. Our home deliveries are dropped off early morning inside insulated cooler bags with custom ice packs, guaranteeing a frosty and crisp layout when opened at your doorstep.",
    },
    {
      id: "faq-freshness",
      category: "freshness",
      question: "What is the maximum shelf life of your cold-pressed juices?",
      answer: "Since we strictly prohibit chemical pasteurization or synthetic preservatives, our juices remain biologically live and loaded with raw active enzymes for up to 3-4 days. For optimal taste, keep them continuously refrigerated between 1°C and 4°C.",
    },
    {
      id: "faq-bulk",
      category: "orders",
      question: "Do you offer wholesale discounts for gym or office bulk coordinates?",
      answer: "Yes, absolutely! We provide special corporate and wholesaling discount rates for ongoing supplies starting at 1 full crate (approx. 24 bottles). Gyms, spas, wellness centers, and tech companies can subscribe to custom ongoing mixes.",
    },
    {
      id: "faq-payments",
      category: "payments",
      question: "What payment gateways are supported for orders?",
      answer: "We accept all major credit and debit cards, direct bank wire transfers, Cash on Delivery (COD), and WhatsApp Pay. Transactions are processed securely via encrypted verification channels.",
    },
    {
      id: "faq-custom",
      category: "custom",
      question: "Can I coordinate custom juice bottles for specific dietary programs?",
      answer: "Definitely! Our certified nutritionist, Marcus, handles custom juice packages based on your personal dietary calorie benchmarks or detox cleanse goals. Contact us or select the 'Custom Juice Packages' service under our products section.",
    },
  ];

  const handleToggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const filteredFaqs = faqs.filter((faq) =>
    selectedCat === "all" ? true : faq.category === selectedCat || (selectedCat === "bulk" && faq.category === "orders")
  );

  return (
    <section
      id="faq"
      className="py-20 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 scroll-mt-10"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">Questions?</span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Frequently Asked Queries
          </h2>
          <div className="h-1.5 w-16 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto rounded-full" />
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Everything you need to understand about our sourcing mechanics, cold pressed delivery times, and organic safety indexes.
          </p>
        </div>

        {/* Quick horizontal selectors */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {[
            { id: "all", label: "All Topics" },
            { id: "freshness", label: "Freshness" },
            { id: "delivery", label: "Shipping" },
            { id: "bulk", label: "Bulk Crates" },
            { id: "payments", label: "Payment APIs" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setSelectedCat(tab.id as any);
                setExpandedId(null);
              }}
              className={`rounded-2xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                selectedCat === tab.id
                  ? "bg-orange-500 text-white shadow-md shadow-orange-500/15"
                  : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/50 dark:border-slate-800"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Accordion Stack */}
        <div className="space-y-4">
          {filteredFaqs.map((faq) => {
            const isExpanded = expandedId === faq.id;
            return (
              <div
                key={faq.id}
                className="overflow-hidden rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 shadow-xs transition-all duration-300"
              >
                {/* Accordion Trigger Header */}
                <button
                  type="button"
                  onClick={() => handleToggle(faq.id)}
                  className="flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-left hover:bg-slate-50/50 dark:hover:bg-slate-850/30 transition-all font-display text-sm sm:text-base font-bold text-slate-850 dark:text-white cursor-pointer"
                >
                  <div className="flex items-start gap-3">
                    <HelpCircle className="h-5 w-5 text-orange-500 shrink-0 mt-0.5" />
                    <span>{faq.question}</span>
                  </div>

                  <span className="rounded-xl bg-orange-100/60 dark:bg-slate-800 p-1.5 text-orange-600 dark:text-orange-400">
                    {isExpanded ? <ChevronUp className="h-4.5 w-4.5" /> : <ChevronDown className="h-4.5 w-4.5" />}
                  </span>
                </button>

                {/* Expanded Answer Body incorporating smooth motion height */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-5 pb-6 sm:px-6 text-xs sm:text-sm text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-4 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
