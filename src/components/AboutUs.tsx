/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CheckCircle2, ShieldCheck, Heart, Leaf } from "lucide-react";
import { motion } from "motion/react";

export default function AboutUs() {
  const promises = [
    {
      icon: <CheckCircle2 className="h-5 w-5 text-orange-500" />,
      title: "100% Pure Squeeze",
      detail: "Absolutely no sugar syrups, standard water dilutions, or cheap bulk concentrates. Simply raw farm fruits in every bottle.",
    },
    {
      icon: <ShieldCheck className="h-5 w-5 text-emerald-500" />,
      title: "Medical-Grade Hygiene",
      detail: "Triple-wash ultrasonic baths for our inputs, sterile cold-filtering chambers, and standard touchless automated bottling processes.",
    },
    {
      icon: <Leaf className="h-5 w-5 text-amber-500" />,
      title: "Eco-Friendly Sourcing",
      detail: "Direct fair-trade supply networks with local biological family farmers, utilizing compostable glass bottles to support the earth.",
    },
    {
      icon: <Heart className="h-5 w-5 text-red-500" />,
      title: "Guaranteed Satisfaction",
      detail: "Our temperature-insulated packaging ensures cold, crisp juice arrival. If you're not fully delighted, we instantly replace it.",
    },
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800/50 scroll-mt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">Our Story</span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Pioneering the Pure Beverage Movement
          </h2>
          <div className="h-1.5 w-16 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto rounded-full" />
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            Founded in 2021, Fruit Juice set out to challenge cheap commercial drinks laden with chemical stabilizers. We believe premium health begins with honest ingredients.
          </p>
        </div>

        {/* Narrative & Promises Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Overlocking Image Stack */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -top-4 -left-4 w-72 h-72 bg-gradient-to-tr from-emerald-500/10 to-orange-500/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800">
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=720&q=80"
                alt="Our sterile juice squeezing preparation process"
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/5] object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Hygienic Squeeze Protocol</span>
                <p className="font-serif text-lg italic mt-1 text-slate-100">"Pristine temperature monitoring from orchard to door."</p>
              </div>
            </div>

            {/* Float Highlight Badge */}
            <div className="absolute -right-6 -bottom-6 bg-gradient-to-tr from-orange-500 to-amber-500 rounded-2xl p-5 text-white shadow-xl max-w-[180px] hidden sm:block">
              <span className="font-display text-3xl font-black">5★</span>
              <p className="text-xs font-semibold mt-1 opacity-90">Rating on transparency & pure taste reviews</p>
            </div>
          </div>

          {/* Right Column: Mission, Vision, Sourcing Detail */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Core Values / Objectives */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="rounded-2xl p-5 bg-neutral-50 dark:bg-slate-800/40 border border-neutral-100 dark:border-slate-800">
                <span className="text-[10px] font-bold text-orange-600 dark:text-orange-400 uppercase tracking-widest block mb-1">Our Mission</span>
                <h4 className="font-display font-bold text-slate-800 dark:text-white text-base">Nurture Lives Daily</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                  To supply refreshing, raw nutrition that boosts wellness, clears body channels, and brings back authentic natural happiness to daily dining.
                </p>
              </div>
              <div className="rounded-2xl p-5 bg-neutral-50 dark:bg-slate-800/40 border border-neutral-100 dark:border-slate-800">
                <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block mb-1">Our Vision</span>
                <h4 className="font-display font-bold text-slate-800 dark:text-white text-base">Sustainable Vitality</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                  To build the premier beverage framework centered wholly on regenerative agriculture, clean manufacturing, and plastic-free carbon setups.
                </p>
              </div>
            </div>

            {/* Why Choose Us Promise list */}
            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                The Fruit Juice Pure Squeeze Guarantee
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {promises.map((promise, index) => (
                  <div
                    key={index}
                    className="flex gap-3 items-start"
                  >
                    <div className="shrink-0 p-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-neutral-100 dark:border-slate-700">
                      {promise.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-800 dark:text-slate-250">
                        {promise.title}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                        {promise.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
