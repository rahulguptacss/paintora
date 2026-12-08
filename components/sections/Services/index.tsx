"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PaintRoller } from "lucide-react";
import type { ServicesSectionData } from "../../types";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Services({ data }: { data: ServicesSectionData }) {
  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      window.history.replaceState(null, "", "#contact");
    }
  };

  return (
    <section
      id={data.id}
      className="pt-10 sm:pt-12 pb-8 sm:pb-10 bg-white border-y border-slate-100 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Header + Feature Living Room Image */}
          <motion.div
            initial={{ opacity: 0, y: 56 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="lg:col-span-5 lg:sticky lg:top-[92px] space-y-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#fff5eb] border border-[#FF7A00]/20 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0b1f3a]">
              <PaintRoller className="w-3.5 h-3.5 text-[#FF7A00]" />
              <span>{data.eyebrow}</span>
            </div>

            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0b1f3a] leading-tight">
                <span className="block">{data.title}</span>
                <span className="block text-[#FF7A00]">
                  {data.title_highlight}
                </span>
              </h2>
              <div className="mt-3 w-10 h-[3px] rounded-full bg-[#FF7A00]" />
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-md">
              {data.subtitle}
            </p>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-100 bg-slate-100 shadow-lg">
              <motion.div className="absolute inset-0" initial={{ scale: 1.16 }} whileInView={{ scale: 1 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 1.1, ease: EASE }}>
                <Image src={data.image} alt={data.image_alt} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
              </motion.div>
            </div>
          </motion.div>

          {/* Right Numbered Cards (01 - 06) */}
          <div className="lg:col-span-7 space-y-5 w-full">
            {data.items.map((item, idx) => (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                whileHover={{ x: 6 }}
                onClick={scrollToContact}
                className="group rounded-xl bg-white border border-slate-100 hover:border-[#FF7A00] p-6 sm:p-7 shadow-[0_8px_28px_rgba(11,31,58,0.05)] hover:shadow-md transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3.5">
                  <span className="font-display text-2xl sm:text-[26px] font-extrabold leading-none text-transparent [-webkit-text-stroke:1.4px_#FF7A00] shrink-0">
                    {item.number}
                  </span>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#0b1f3a] group-hover:text-[#FF7A00] transition-colors">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
