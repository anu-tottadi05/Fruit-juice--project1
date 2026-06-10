/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Facebook, Twitter, Instagram, Linkedin, Send, Mail, CheckCircle2, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FooterProps {
  scrollToSection: (id: string) => void;
}

export default function Footer({ scrollToSection }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);
  const [newsletterError, setNewsletterError] = useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) {
      setNewsletterError("Email is required");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(newsletterEmail)) {
      setNewsletterError("Provide a valid email");
      return;
    }

    setNewsletterError("");
    setNewsletterSuccess(true);
    setNewsletterEmail("");
    
    // Auto reset success message after 5 seconds
    setTimeout(() => {
      setNewsletterSuccess(false);
    }, 5000);
  };

  const handleFooterLinkClick = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-16 scroll-mt-10" id="brand-footer">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Upper Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 items-start pb-12 border-b border-slate-800">
          
          {/* Brand/Slogan Panel */}
          <div className="lg:col-span-4 space-y-4">
            <button
              onClick={(e) => handleFooterLinkClick("home", e)}
              className="flex items-center gap-2 font-display text-2xl font-black italic tracking-wider text-orange-500 cursor-pointer text-left"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-550 shadow-md">
                <span className="not-italic text-sm">🍊</span>
              </div>
              <span className="font-display font-black text-white uppercase tracking-tight not-italic leading-none">
                Fruit <span className="text-orange-500">Juice</span>
              </span>
            </button>
            
            <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed">
              We design cold-pressed raw nutrition profiles that keep enzymes active, delivering pure, delicious biological vitality directly to families and events daily.
            </p>

            {/* Social handles */}
            <div className="flex gap-2 pt-2">
              {[
                { icon: <Facebook className="h-4 w-4" />, name: "Facebook", href: "https://facebook.com/fruitjuice" },
                { icon: <Twitter className="h-4 w-4" />, name: "Twitter", href: "https://twitter.com/fruitjuice" },
                { icon: <Instagram className="h-4 w-4" />, name: "Instagram", href: "https://instagram.com/fruitjuice" },
                { icon: <Linkedin className="h-4 w-4" />, name: "LinkedIn", href: "https://linkedin.com/company/fruitjuice" },
              ].map((soc, i) => (
                <a
                  key={i}
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl bg-slate-800 border border-slate-750 p-2 text-slate-400 hover:text-orange-500 dark:hover:text-orange-400 hover:bg-slate-700 transition-all cursor-pointer"
                  title={soc.name}
                >
                  {soc.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links column */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-display text-xs font-bold tracking-widest text-slate-200 uppercase">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              {[
                { id: "home", label: "Home" },
                { id: "about", label: "About Us" },
                { id: "products", label: "Catalog" },
                { id: "expertise", label: "Expertise" },
                { id: "pricing", label: "Pricing" },
              ].map((lnk) => (
                <li key={lnk.id}>
                  <a
                    href={`#${lnk.id}`}
                    onClick={(e) => handleFooterLinkClick(lnk.id, e)}
                    className="hover:text-orange-500 transition-colors"
                  >
                    {lnk.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Columns */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-display text-xs font-bold tracking-widest text-slate-200 uppercase">
              Support Core
            </h4>
            <ul className="space-y-2 text-xs">
              {[
                { id: "faq", label: "FAQs" },
                { id: "contact", label: "Contact Us" },
                { id: "about", label: "Terms of Freshness" },
                { id: "about", label: "Privacy Policy" },
              ].map((lnk, idx) => (
                <li key={idx}>
                  <a
                    href={`#${lnk.id}`}
                    onClick={(e) => handleFooterLinkClick(lnk.id, e)}
                    className="hover:text-orange-500 transition-colors"
                  >
                    {lnk.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter subscription form */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-display text-xs font-bold tracking-widest text-slate-200 uppercase">
              The Freshness Circle
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Subscribe to obtain special promo campaigns, healthy cleanse tips, and seasonal exotic flavor arrivals.
            </p>

            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <div className="relative flex items-center bg-slate-800 rounded-2xl border border-slate-750 px-3 py-1 text-xs">
                <Mail className="h-4 w-4 text-slate-500 mr-2" />
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    if (newsletterError) setNewsletterError("");
                  }}
                  placeholder="Enter email address"
                  className="w-full bg-transparent py-2.5 text-white focus:outline-hidden"
                />
                
                <button
                  type="submit"
                  className="rounded-xl bg-orange-550 hover:bg-orange-600 p-2 text-white hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-md shadow-orange-500/10"
                  title="Subscribe"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Newsletter Validations Feedbacks */}
              <AnimatePresence mode="wait">
                {newsletterError && (
                  <motion.span
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-[11px] text-red-400 flex items-center gap-1"
                  >
                    <AlertCircle className="h-3 w-3" />
                    <span>{newsletterError}</span>
                  </motion.span>
                )}
                
                {newsletterSuccess && (
                  <motion.span
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-[11px] text-emerald-400 flex items-center gap-1 font-semibold"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Subscribed! Welcome inside. 🍊</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </form>
          </div>

        </div>

        {/* Lower row copyright indicators */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-4">
          <p>© 2026 Fruit Juice Squeeze Corp. Squeezed raw & fresh with zero preservatives.</p>
          <div className="flex gap-4">
            <a href="#about" onClick={(e) => handleFooterLinkClick("about", e)} className="hover:text-orange-500">Terms of Use</a>
            <a href="#about" onClick={(e) => handleFooterLinkClick("about", e)} className="hover:text-orange-500">Privacy Sourcing Code</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
