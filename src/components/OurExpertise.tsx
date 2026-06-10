/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { Sparkles, ShieldCheck, Heart, Truck, Award, Users, Plus } from "lucide-react";
import { motion } from "motion/react";

export default function OurExpertise() {
  const [stats, setStats] = useState({
    customers: 0,
    orders: 0,
    experience: 0,
    varieties: 0,
  });

  const sectionRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    // Simple intersection observer to trigger count-up on scroll view
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;

    const duration = 2000; // 2 seconds animation duration
    const frames = 60;
    const interval = duration / frames;

    let frame = 0;
    const timer = setInterval(() => {
      frame++;
      const progress = frame / frames;

      // Cubic ease-out formula
      const easeProgress = 1 - Math.pow(1 - progress, 3);

      setStats({
        customers: Math.floor(easeProgress * 15200),
        orders: Math.floor(easeProgress * 45800),
        experience: Math.floor(easeProgress * 5),
        varieties: Math.floor(easeProgress * 18),
      });

      if (frame >= frames) {
        clearInterval(timer);
        // Correct to precise finish counts
        setStats({
          customers: 15200,
          orders: 45800,
          experience: 5,
          varieties: 18,
        });
      }
    }, interval);

    return () => clearInterval(timer);
  }, [hasAnimated]);

  const strengths = [
    {
      icon: <Sparkles className="h-6 w-6 text-orange-500" />,
      title: "100% Fresh Ingredients",
      desc: "Fruits handpicked in morning light, squeeze-bottled within hours. No artificial extracts or generic water stretching.",
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-emerald-500" />,
      title: "No Artificial Preservatives",
      desc: "Zero chemical pasteurization or chemical synthetic additives. Absolute raw enzymes and biological nutrients locked inside.",
    },
    {
      icon: <Heart className="h-6 w-6 text-red-500" />,
      title: "Hygienic Preparation",
      desc: "Squeezed inside sterile multi-stage stainless steel machinery featuring full ultrasonic wash sanitization runs.",
    },
    {
      icon: <Truck className="h-6 w-6 text-blue-500" />,
      title: "Fast Delivery",
      desc: "Dedicated temperature-insulated cold delivery vehicles keeping juice perfectly chilled during its transit.",
    },
    {
      icon: <Award className="h-6 w-6 text-amber-500" />,
      title: "Premium Quality Fruits",
      desc: "Using export-grade orchard fruits sourced directly from local agricultural fair-trade family fields.",
    },
    {
      icon: <Users className="h-6 w-6 text-purple-500" />,
      title: "Experienced Team",
      desc: "Certified food dietitians and juice mixology experts formulating each nutritional pack for daily energy stability.",
    },
  ];

  return (
    <section
      id="expertise"
      ref={sectionRef}
      className="py-20 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 scroll-mt-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">Our Strengths</span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Uncompromising Standards of Purity
          </h2>
          <div className="h-1.5 w-16 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto rounded-full" />
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            We focus on absolute transparency at every production stage. Read what makes our proprietary cold-pressed approach uniquely premium.
          </p>
        </div>

        {/* Strengths 6-Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {strengths.map((item, index) => (
            <div
              key={index}
              className="group rounded-3xl bg-neutral-50 dark:bg-slate-800/30 p-6 md:p-8 border border-neutral-100 dark:border-slate-800/80 hover:bg-neutral-100/50 dark:hover:bg-slate-800/60 hover:shadow-lg transition-all duration-300"
            >
              <div className="shrink-0 mb-5 inline-flex items-center justify-center rounded-2xl bg-white dark:bg-slate-900 shadow-md p-3 border border-slate-100 dark:border-slate-850 group-hover:scale-105 transition-transform duration-300">
                {item.icon}
              </div>

              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white group-hover:text-orange-500 transition-colors mb-2">
                {item.title}
              </h3>

              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Statistics Counters Banner panel */}
        <div className="rounded-[40px] bg-gradient-to-r from-orange-500 via-amber-500 to-emerald-500 p-[1.5px] shadow-xl shadow-orange-500/5">
          <div className="rounded-[38.5px] bg-white dark:bg-slate-900 px-6 py-10 md:py-14 sm:px-12 grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center">
            
            {/* Happy Customers Counter */}
            <div className="space-y-1">
              <div className="flex items-center justify-center font-display text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white">
                <span>{stats.customers.toLocaleString()}</span>
                <Plus className="h-5 w-5 sm:h-7 sm:w-7 text-orange-500 stroke-[3px]" />
              </div>
              <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Happy Customers
              </p>
            </div>

            {/* Orders Delivered Counter */}
            <div className="space-y-1 border-l border-slate-150 dark:border-slate-800 pl-4">
              <div className="flex items-center justify-center font-display text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white">
                <span>{stats.orders.toLocaleString()}</span>
                <Plus className="h-5 w-5 sm:h-7 sm:w-7 text-emerald-500 stroke-[3px]" />
              </div>
              <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Orders Delivered
              </p>
            </div>

            {/* Years of Experience Counter */}
            <div className="space-y-1 border-l border-slate-150 dark:border-slate-800 pl-4">
              <div className="flex items-center justify-center font-display text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white">
                <span>{stats.experience}</span>
                <Plus className="h-5 w-5 sm:h-7 sm:w-7 text-amber-500 stroke-[3px]" />
              </div>
              <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Years Active
              </p>
            </div>

            {/* Juice Varieties Counter */}
            <div className="space-y-1 border-l border-slate-150 dark:border-slate-800 pl-4">
              <div className="flex items-center justify-center font-display text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white">
                <span>{stats.varieties}</span>
                <Plus className="h-5 w-5 sm:h-7 sm:w-7 text-red-500 stroke-[3px]" />
              </div>
              <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Juice Varieties
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
