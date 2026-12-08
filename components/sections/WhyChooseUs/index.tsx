"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import AnimatedCounter from "../../ui/AnimatedCounter";
import type { WhySectionData } from "../../types";

const EASE = [0.22, 1, 0.36, 1] as const;

function TwoToneRollerIcon({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="7" width="22" height="10" rx="2.5" fill="#FF7A00" />
      <rect x="9" y="10" width="16" height="3" rx="1.5" fill="#FFF3E8" />
      <path
        d="M28 12H31.5C32.8807 12 34 13.1193 34 14.5V17.5C34 18.8807 32.8807 20 31.5 20H21.5C20.1193 20 19 21.1193 19 22.5V25"
        stroke="#0b1f3a"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <rect x="16" y="25" width="6" height="10" rx="2" fill="#0b1f3a" />
      <circle cx="19" cy="32" r="1.1" fill="#FFF3E8" />
    </svg>
  );
}

function TwoToneSafetyIcon({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M9 20C9 13.9249 13.9249 9 20 9C26.0751 9 31 13.9249 31 20H9Z"
        fill="#FF7A00"
      />
      <rect x="17.5" y="7.5" width="5" height="6" rx="2" fill="#FF7A00" />
      <rect x="7" y="19.5" width="26" height="3" rx="1.5" fill="#FF7A00" />
      <path
        d="M10.5 25.5C10.5 24.6716 11.1716 24 12 24H28C28.8284 24 29.5 24.6716 29.5 25.5V27.2C29.5 29.5 27.6 31.2 25.3 31.2H23.2C21.9 31.2 21 30.2 20.5 29.2C20.2 28.6 19.8 28.6 19.5 29.2C19 30.2 18.1 31.2 16.8 31.2H14.7C12.4 31.2 10.5 29.5 10.5 27.2V25.5Z"
        fill="#0b1f3a"
      />
    </svg>
  );
}

export default function WhyChooseUs({ data }: { data: WhySectionData }) {
  return (
    <section id={data.id} className="pt-8 sm:pt-10 pb-6 sm:pb-8 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Copy & Vertical-Divided Animated Counter Cards */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-6 space-y-5"
          >
            <div className="inline-flex items-center gap-2 rounded-md bg-[#FFF3E8] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#0b1f3a]">
              <TwoToneRollerIcon className="w-4 h-4 shrink-0" />
              <span>{data.eyebrow}</span>
            </div>

            <div>
              <h2 className="font-display text-3xl sm:text-[36px] lg:text-[40px] font-extrabold text-[#0b1f3a] leading-[1.15] tracking-tight">
                {data.title}{" "}
                <span className="text-[#FF7A00]">{data.title_highlight}</span>
              </h2>
              <div className="mt-3.5 w-14 h-[4px] rounded-full bg-[#FFB000]" />
            </div>

            <p className="text-[15px] sm:text-[16px] text-[#475569] leading-[1.65] max-w-[520px]">
              {data.description}
            </p>

            <div className="grid grid-cols-2 gap-3 pt-1 sm:gap-4">
              {data.stats.map((st, idx) => (
                <motion.div
                  key={st.label}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE }}
                  whileHover={{ y: -3 }}
                  className="rounded-xl bg-[#FFF3E8] px-3 py-3 flex items-center gap-2 sm:gap-3.5 sm:px-5 sm:py-4"
                >
                  <div className="shrink-0">
                    {st.icon === "roller" ? (
                      <TwoToneRollerIcon className="w-9 h-9" />
                    ) : (
                      <TwoToneSafetyIcon className="w-9 h-9" />
                    )}
                  </div>

                  <span
                    aria-hidden="true"
                    className="w-[1.5px] h-11 bg-[#0b1f3a]/20 shrink-0"
                  />

                  <div className="min-w-0">
                    <div className="font-display text-[22px] sm:text-[28px] font-extrabold text-[#0b1f3a] leading-none tracking-tight">
                      <AnimatedCounter value={st.value} />
                    </div>
                    <p className="text-[11px] font-medium text-[#475569] mt-1.5 leading-tight sm:text-[12px]">
                      {st.label}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Overlapping Painters & Living Room Inset Visual */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-6 relative pb-4 pl-4 sm:pl-6"
          >
            <div className="relative aspect-[4/3.2] w-full overflow-hidden rounded-2xl bg-slate-100 shadow-xl">
              <motion.div className="absolute inset-0" initial={{ scale: 1.16 }} whileInView={{ scale: 1 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 1.15, ease: EASE }}>
                <Image src={data.image_main} alt={data.image_main_alt} fill sizes="(max-width: 1024px) 95vw, 45vw" className="object-cover" />
              </motion.div>
            </div>

            <motion.div
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="absolute left-0 bottom-0 w-[44%] aspect-square rounded-2xl overflow-hidden border-[5px] border-white shadow-2xl bg-white"
            >
              <Image
                src={data.image_inset}
                alt={data.image_inset_alt}
                fill
                sizes="(max-width: 1024px) 44vw, 22vw"
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
