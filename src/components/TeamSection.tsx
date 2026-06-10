/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Facebook, Twitter, Instagram, Linkedin, Shovel, Apple } from "lucide-react";
import { motion } from "motion/react";
import { TeamMember } from "../types";

export default function TeamSection() {
  const staff: TeamMember[] = [
    {
      id: "team-clara",
      name: "Clara Squeeze",
      role: "Founder & Chief Executive Officer",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80",
      bio: "An agriculture wellness advocate with 12 years in botanical science. Clara oversees absolute purity and agricultural fair-trade relations.",
      socials: {
        linkedin: "https://linkedin.com/in/fruitjuice-clara",
        instagram: "https://instagram.com/fruitjuice_clara",
        twitter: "https://twitter.com/clara_squeeze",
      },
    },
    {
      id: "team-marcus",
      name: "Marcus Zest",
      role: "Head Juice Expert & Mixologist",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80",
      bio: "Certified dietician formulating juice pairings that maximize raw mineral assimilation and active digestive enzyme counts.",
      socials: {
        linkedin: "https://linkedin.com/in/fruitjuice-marcus",
        facebook: "https://facebook.com/marcus.zest",
        instagram: "https://instagram.com/marcus_zests",
      },
    },
    {
      id: "team-leon",
      name: "Leon Sprint",
      role: "Logistics Delivery Lead",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80",
      bio: "Manages our fleet of temperature-insulated cold delivery vans, guaranteeing juices arrive frosty and fresh within hours of squeezing.",
      socials: {
        linkedin: "https://linkedin.com/in/fruitjuice-leon",
        twitter: "https://twitter.com/leon_sprint",
      },
    },
    {
      id: "team-elena",
      name: "Elena Bloom",
      role: "Customer Advocacy Lead",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80",
      bio: "Our health-first advocate driving responsive order modifications, corporate package adjustments, and customer inquiries with bright energy.",
      socials: {
        instagram: "https://instagram.com/elena_bloom",
        linkedin: "https://linkedin.com/in/fruitjuice-elena",
        facebook: "https://facebook.com/elena.bloom",
      },
    },
  ];

  return (
    <section
      id="team"
      className="py-20 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 scroll-mt-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Title Info */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-600 dark:text-orange-400">Our Experts</span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            The Fresh Juice Mindset Elite
          </h2>
          <div className="h-1.5 w-16 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto rounded-full" />
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Meet the driven agriculture, nutrition, logistics, and wellness specialists working behind the screens to deliver pure biological vitality to your table daily.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {staff.map((person) => (
            <div
              key={person.id}
              className="group rounded-3xl bg-neutral-50 dark:bg-slate-800/20 pb-6 overflow-hidden border border-neutral-100 dark:border-slate-800/80 hover:bg-neutral-100 dark:hover:bg-slate-800/30 hover:shadow-xl transition-all duration-300"
            >
              {/* Headshot with scaling overlay */}
              <div className="relative overflow-hidden aspect-square bg-slate-150">
                <img
                  src={person.image}
                  alt={person.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transform duration-500 group-hover:scale-105"
                />
                
                {/* Floating Brand Graphic */}
                <div className="absolute bottom-3 left-3 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xs p-1.5 rounded-xl border border-slate-100 dark:border-slate-850">
                  <Apple className="h-4 w-4 text-orange-500" />
                </div>
              </div>

              {/* Inscriptions */}
              <div className="pt-5 px-5 space-y-3">
                <div>
                  <h3 className="font-display text-base font-bold text-slate-850 dark:text-white group-hover:text-orange-500 transition-colors">
                    {person.name}
                  </h3>
                  <p className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mt-0.5">
                    {person.role}
                  </p>
                </div>

                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                  {person.bio}
                </p>

                {/* Social Networks anchor row */}
                <div className="flex gap-2.5 pt-1">
                  {person.socials.linkedin && (
                    <a
                      href={person.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg p-1.5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-750 text-slate-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
                      title="LinkedIn"
                    >
                      <Linkedin className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {person.socials.instagram && (
                    <a
                      href={person.socials.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg p-1.5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-750 text-slate-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
                      title="Instagram"
                    >
                      <Instagram className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {person.socials.twitter && (
                    <a
                      href={person.socials.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg p-1.5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-750 text-slate-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
                      title="Twitter"
                    >
                      <Twitter className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {person.socials.facebook && (
                    <a
                      href={person.socials.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg p-1.5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-750 text-slate-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
                      title="Facebook"
                    >
                      <Facebook className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
