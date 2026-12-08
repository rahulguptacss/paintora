"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { AboutSectionData } from "../../types";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function About({ data }: { data: AboutSectionData }) {
  const scrollTo = (href: string) => {
    if (!href.startsWith("#")) return;
    const el = document.getElementById(href.slice(1));
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  };

  return (
    <section id={data.id} className="pt-12 sm:pt-16 pb-8 sm:pb-10 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-9 items-center">
          {/* Left Large Wall & Ladder Image */}
          <motion.div
            initial={{ opacity: 0, y: 64 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
            whileHover={{ y: -4 }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[4/4] w-full overflow-hidden rounded-2xl border border-slate-100 bg-slate-100 shadow-lg">
              <motion.div className="absolute inset-0" initial={{ scale: 1.18 }} whileInView={{ scale: 1 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 1.15, ease: EASE }}>
                <Image src={data.image_main} alt={data.image_main_alt} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
              </motion.div>
            </div>
          </motion.div>

          {/* Center Editorial Copy & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
            className="lg:col-span-4 space-y-5"
          >
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0b1f3a]">
                {data.eyebrow}
              </div>
              <div className="mt-2 w-16 h-[3px] rounded-full bg-[#FFB000]" />
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0b1f3a] leading-[1.12]">
              <span className="block">{data.title}</span>
              <span className="block text-[#FF7A00]">{data.title_highlight}</span>
              <span className="block">{data.title_end}</span>
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {data.description}
            </p>

            <div className="pt-1">
              <motion.a
                href={data.button_href}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(data.button_href);
                }}
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#FF7A00] hover:bg-[#e56d00] text-white px-6 py-3 text-xs font-bold uppercase tracking-wider shadow-md shadow-[#FF7A00]/25 transition-colors"
              >
                <span>{data.button_text}</span>
                <ArrowRight className="w-4 h-4" />
              </motion.a>
            </div>
          </motion.div>

          {/* Right Bottom-Aligned Paint Cans Image */}
          <motion.div
            initial={{ opacity: 0, y: 56 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.14, ease: EASE }}
            whileHover={{ y: -4 }}
            className="md:col-span-2 lg:col-span-3 lg:self-end"
          >
            <div className="relative aspect-[3/3.6] w-full max-w-[280px] mx-auto lg:max-w-none rounded-2xl overflow-hidden shadow-lg border border-slate-100 bg-slate-100">
              <Image
                src={data.image_inset}
                alt={data.image_inset_alt}
                fill
                sizes="(max-width: 1024px) 60vw, 24vw"
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
