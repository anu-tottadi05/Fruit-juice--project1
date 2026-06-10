/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Phone, Mail, MapPin, Send, AlertCircle, CheckCircle2, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = "Full name is required";
    if (!formData.subject.trim()) tempErrors.subject = "Subject is required";
    if (!formData.message.trim()) tempErrors.message = "Message text is required";
    if (!formData.email.trim()) {
      tempErrors.email = "Email address is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Provide a valid email address";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSending(true);
    // Simulate API delivery
    setTimeout(() => {
      setIsSending(false);
      setIsSuccess(true);
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    }, 1500);
  };

  const handleWhatsAppChat = () => {
    const text = encodeURIComponent("Hello Fruit Juice! 🍏 I raised an inquiry from your corporate website contact page. Please verify my connection.");
    window.open(`https://wa.me/15550199?text=${text}`, "_blank");
  };

  return (
    <section
      id="contact"
      className="py-20 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 scroll-mt-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Title Indicator */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-600 dark:text-orange-400">Get In Touch</span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Connect For Organic Freshness
          </h2>
          <div className="h-1.5 w-16 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto rounded-full" />
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Whether inquiring about wedding catering plans, scheduling bulk office subscriptions, or dropping feedback, we reply within 2 hours.
          </p>
        </div>

        {/* Double Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Contact Coordinates & Map Block */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            
            <div className="space-y-6">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Our Corporate Contact Core
              </h3>

              <div className="space-y-4">
                {/* Physical Location */}
                <div className="flex gap-4">
                  <div className="shrink-0 flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 dark:bg-orange-950/65 text-orange-600 dark:text-orange-400 border border-orange-500/10">
                    <MapPin className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                      Our Head Juice Bar
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-350 font-semibold mt-1">
                      789 Raw Squeeze Boulevard, Suite 100, Orange District, CA 90210
                    </p>
                  </div>
                </div>

                {/* Direct Line */}
                <div className="flex gap-4">
                  <div className="shrink-0 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-950/65 text-emerald-600 dark:text-emerald-400 border border-emerald-500/10">
                    <Phone className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                      Call / Hotline
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-350 font-semibold mt-1 hover:text-orange-550 transition-colors">
                      <a href="tel:+15550199">+1 (555) 0199 / +1 (555) 0122</a>
                    </p>
                  </div>
                </div>

                {/* Email Address */}
                <div className="flex gap-4">
                  <div className="shrink-0 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 dark:bg-amber-950/65 text-amber-600 dark:text-amber-400 border border-amber-500/10">
                    <Mail className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                      Inquiries Inbox
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-350 font-semibold mt-1 hover:text-orange-550 transition-colors">
                      <a href="mailto:hello@fruitjuicecleanse.com">hello@fruitjuice.com</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Mockup Platform Block */}
            <div className="relative rounded-3xl overflow-hidden aspect-[1.8] bg-slate-100 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800 shadow-xs flex items-center justify-center">
              {/* Stylized organic aesthetic grid layout as a modern alternative map */}
              <div className="absolute inset-0 opacity-20 dark:opacity-[0.03] select-none pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1.5px, transparent 1.5px)', backgroundSize: '16px 16px' }} />
              
              <div className="absolute inset-0 bg-gradient-to-tr from-orange-400/10 to-emerald-400/5" />
              
              {/* Centered stylized Pin marker */}
              <div className="relative text-center flex flex-col items-center gap-1.5 z-10 p-4">
                <div className="relative flex h-10 scale-[1.3] w-10 items-center justify-center rounded-full bg-orange-550 text-white shadow-xl shadow-orange-550/30 border-2 border-white animate-bounce">
                  <span className="text-xl">🍊</span>
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-orange-550 rotate-45" />
                </div>
                <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-xs px-3.5 py-1.5 rounded-xl border border-slate-150 dark:border-slate-800 shadow-xl">
                  <p className="text-[10px] font-black uppercase text-slate-900 dark:text-white">Our Orchard Kitchen</p>
                  <p className="text-[9px] text-slate-400 dark:text-slate-500 font-medium">Map Lat: 34.0522° N, 118.2437° W</p>
                </div>
              </div>

              {/* Action buttons directly on map */}
              <a
                href="https://maps.google.com/?q=Los+Angeles+CA"
                target="_blank"
                rel="noreferrer"
                className="absolute bottom-3 right-3 rounded-lg bg-orange-550 hover:bg-orange-600 px-3 py-1.5 font-display text-[10px] font-bold text-white shadow-md cursor-pointer"
              >
                Expand Real Map
              </a>
            </div>

          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7 rounded-[32px] bg-neutral-50 dark:bg-slate-800/25 p-8 border border-neutral-100 dark:border-slate-800/80 flex flex-col justify-center">
            
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.div
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      Transmit a Connection Dispatch
                    </h3>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                      Fill out the parameters below and our dietitians will respond within hours.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name field */}
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-350 mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Timothy Squeeze"
                          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 focus:border-orange-500 focus:outline-hidden dark:bg-slate-900 dark:border-slate-750 dark:text-white"
                        />
                        {errors.name && (
                          <span className="mt-1 flex items-center gap-1 text-[11px] text-red-500">
                            <AlertCircle className="h-3.5 w-3.5" />
                            {errors.name}
                          </span>
                        )}
                      </div>

                      {/* Email field */}
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-350 mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="timothy@example.com"
                          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 focus:border-orange-500 focus:outline-hidden dark:bg-slate-900 dark:border-slate-750 dark:text-white"
                        />
                        {errors.email && (
                          <span className="mt-1 flex items-center gap-1 text-[11px] text-red-500">
                            <AlertCircle className="h-3.5 w-3.5" />
                            {errors.email}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Subject field */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-350 mb-1">
                        Inquiry Subject *
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Corporate Catering / Weekly subscription query"
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 focus:border-orange-500 focus:outline-hidden dark:bg-slate-900 dark:border-slate-750 dark:text-white"
                      />
                      {errors.subject && (
                        <span className="mt-1 flex items-center gap-1 text-[11px] text-red-500">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.subject}
                        </span>
                      )}
                    </div>

                    {/* Message field */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-350 mb-1">
                        Message Coordinates *
                      </label>
                      <textarea
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Detail your requirements here..."
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 focus:border-orange-500 focus:outline-hidden dark:bg-slate-900 dark:border-slate-750 dark:text-white resize-none"
                      />
                      {errors.message && (
                        <span className="mt-1 flex items-center gap-1 text-[11px] text-red-500">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.message}
                        </span>
                      )}
                    </div>

                    {/* Submit Row */}
                    <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                      {/* WhatsApp fallback button */}
                      <button
                        type="button"
                        onClick={handleWhatsAppChat}
                        className="flex items-center justify-center gap-1.5 rounded-xl border border-emerald-500/30 text-emerald-600/90 hover:bg-emerald-50 dark:hover:bg-emerald-950 px-5 py-2.5 text-xs font-black cursor-pointer transition-all"
                      >
                        <MessageSquare className="h-4 w-4" />
                        <span>Chat via WhatsApp</span>
                      </button>

                      <button
                        type="submit"
                        disabled={isSending}
                        className="flex items-center justify-center gap-2 rounded-xl bg-orange-550 hover:bg-orange-655 px-6 py-3 font-display font-black text-xs uppercase tracking-wider text-white shadow-md shadow-orange-500/10 cursor-pointer disabled:opacity-50 transition-all hover:scale-[1.02]"
                      >
                        {isSending ? (
                          <>
                            <div className="h-4.5 w-4.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                            <span>Transmitting...</span>
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4" />
                            <span>Send Message</span>
                          </>
                        )}
                      </button>
                    </div>

                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="contact-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="text-center py-10 space-y-4 flex flex-col items-center"
                >
                  <div className="h-14 w-14 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-650 flex items-center justify-center">
                    <CheckCircle2 className="h-8 w-8 stroke-[3.5px]" />
                  </div>

                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    Transmission Successful!
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto leading-relaxed">
                    Thank you contacting us! Elena from advocacy has received your submission and is reviewing it. We will reply shortly.
                  </p>

                  <button
                    type="button"
                    onClick={() => setIsSuccess(false)}
                    className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-805 text-slate-700 dark:text-slate-300 px-5 py-2 text-xs font-bold cursor-pointer transition-all"
                  >
                    Send Another Dispatch
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}
