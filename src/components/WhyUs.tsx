/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, CheckCircle, ThumbsUp, Timer, ShieldAlert, Award, Smile } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Testimonial } from "../types";

export default function WhyUs() {
  const [activeSlide, setActiveSlide] = useState(0);

  const benefits = [
    {
      icon: <CheckCircle className="h-5 w-5 text-orange-600" />,
      title: "Fresh Daily",
      desc: "Harvested and squeezer-extracted morning-fresh with no layout delay. Never stored stale on shelves.",
    },
    {
      icon: <Award className="h-5 w-5 text-emerald-600" />,
      title: "Affordable Pricing",
      desc: "Top-tier premium organic grade-A cold press beverages scaled at honest consumer friendly prices.",
    },
    {
      icon: <ThumbsUp className="h-5 w-5 text-amber-600" />,
      title: "Natural Taste",
      desc: "No artificial chemical preservatives, sweeteners, syrups or water diluting. Pure nature.",
    },
    {
      icon: <Timer className="h-5 w-5 text-blue-600" />,
      title: "Quick Delivery",
      desc: "Contactless delivery dropped daily in temperature-insulated cold cases straight to your doorstep.",
    },
    {
      icon: <Smile className="h-5 w-5 text-indigo-600" />,
      title: "Trusted by Customers",
      desc: "Backed by 15,000+ local recurring subscriptions and five-star rating indices.",
    },
    {
      icon: <CheckCircle className="h-5 w-5 text-purple-600" />,
      title: "Premium Service",
      desc: "Tailor-made corporate catering and mixologist bars customizable for client coordinates.",
    },
  ];

  const reviewsList: Testimonial[] = [
    {
      id: "rev-1",
      name: "Sophia Vance",
      role: "Wellness Coach & Influencer",
      rating: 5,
      comment: "Fruit Juice's organic cold pressed mango juice makes my busy morning schedule feel like a tropical holiday! Squeezed clean without chemical sweeteners, my family simply cannot go back to store bought items.",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80",
      date: "May 2026",
    },
    {
      id: "rev-2",
      name: "David Miller",
      role: "Operations VP, TechSpace Corp",
      rating: 5,
      comment: "We hired the Event Catering service for our 300-person tech summit. They set up an incredibly sleek rustic juice bar, blending customized packages in real time. Our staff was fully energized and blown away!",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
      date: "June 2026",
    },
    {
      id: "rev-3",
      name: "Amelia Chen",
      role: "Marathon Runner & Athlete",
      rating: 5,
      comment: "Their cold pressed watermelon juice is the perfect post-run hydrator. The daily contactless morning drop is reliable and always frosty cold. Zero bloating and pure refreshing recovery!",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80",
      date: "April 2026",
    },
  ];

  // Auto-play the Testimonial Carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev === reviewsList.length - 1 ? 0 : prev + 1));
    }, 8000);
    return () => clearInterval(interval);
  }, [reviewsList.length]);

  const handlePrev = () => {
    setActiveSlide((prev) => (prev === 0 ? reviewsList.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev === reviewsList.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="whyus" className="py-20 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 scroll-mt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Core Double Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Why Customers Love Us */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-orange-600 dark:text-orange-400">Our Identity</span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
                Crafting Beverages That Truly Elevate Your Day
              </h2>
              <div className="h-1.5 w-16 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full" />
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                We design premium beverage experiences combining state-of-the-art packaging science with nature's pure farm ingredients. Here is why our brand remains local health lovers' top choice:
              </p>
            </div>

            {/* Benefits 3x2 Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              {benefits.map((b, idx) => (
                <div key={idx} className="flex gap-3">
                  <div className="shrink-0 p-2.5 rounded-xl bg-orange-550/10 text-orange-600 dark:bg-orange-950/40 dark:text-orange-400 h-10 w-10 flex items-center justify-center border border-orange-500/10">
                    {b.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 dark:text-white">{b.title}</h4>
                    <p className="text-[11px] text-slate-400 dark:text-slate-400 mt-1 leading-relaxed">
                      {b.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Carousel Testimonials Box */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-r from-emerald-500/5 to-orange-500/5 blur-xl pointer-events-none" />
            
            {/* Main Premium Testimonial Card */}
            <div className="relative rounded-3xl bg-neutral-50 dark:bg-slate-800/30 p-8 md:p-10 border border-neutral-100 dark:border-slate-800">
              
              {/* Giant quote graphic icon */}
              <span className="absolute top-4 right-8 font-serif leading-none text-7xl font-bold select-none text-slate-100 dark:text-slate-800/90 pointer-events-none">
                “
              </span>

              {/* Slider Content Wrapper */}
              <div className="min-h-[220px] flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSlide}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.35 }}
                    className="space-y-4"
                  >
                    {/* Stars rating */}
                    <div className="flex gap-1">
                      {Array.from({ length: reviewsList[activeSlide].rating }).map((_, i) => (
                        <Star key={i} className="h-4.5 w-4.5 fill-amber-400 stroke-amber-400" />
                      ))}
                    </div>

                    {/* Review text */}
                    <p className="font-serif italic text-sm text-slate-600 dark:text-slate-350 leading-relaxed">
                      "{reviewsList[activeSlide].comment}"
                    </p>

                    {/* Profile row */}
                    <div className="flex items-center gap-3 pt-4">
                      <img
                        src={reviewsList[activeSlide].image}
                        alt={reviewsList[activeSlide].name}
                        referrerPolicy="no-referrer"
                        className="h-11 w-11 rounded-full object-cover border-2 border-orange-500"
                      />
                      <div>
                        <h4 className="text-xs font-bold text-slate-850 dark:text-white">
                          {reviewsList[activeSlide].name}
                        </h4>
                        <p className="text-[10px] text-slate-400 dark:text-emerald-400/80 font-medium">
                          {reviewsList[activeSlide].role}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Slides Navigation buttons */}
                <div className="flex items-center justify-between border-t border-slate-200/50 dark:border-slate-700/60 pt-4 mt-6">
                  {/* Slide Indicators */}
                  <div className="flex gap-1.5">
                    {reviewsList.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveSlide(idx)}
                        className={`h-2 rounded-full cursor-pointer transition-all ${
                          activeSlide === idx ? "w-6 bg-orange-500" : "w-2 bg-slate-300 dark:bg-slate-700"
                        }`}
                        aria-label={`Go to slide ${idx + 1}`}
                      />
                    ))}
                  </div>

                  <div className="flex gap-1">
                    <button
                      onClick={handlePrev}
                      className="rounded-xl border border-slate-200 dark:border-slate-700 p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                      title="Previous Review"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      onClick={handleNext}
                      className="rounded-xl border border-slate-200 dark:border-slate-700 p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                      title="Next Review"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
