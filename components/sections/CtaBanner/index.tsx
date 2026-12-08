"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PhoneCall } from "lucide-react";
import type { CtaBannerSectionData } from "../../types";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function CtaBanner({ data }: { data: CtaBannerSectionData }) {
  return (
    <section className="pt-6 sm:pt-8 pb-4 sm:pb-6 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="relative bg-[#061f39] text-white shadow-xl flex flex-col md:flex-row items-stretch md:items-center"
        >
          {/* Left Pop-Out Image with 3D Folded Top-Right Corner */}
          <div className="relative md:w-[270px] lg:w-[300px] shrink-0 h-44 sm:h-48 md:h-[132px] md:-mt-4">
            <div className="relative w-full h-full overflow-hidden shadow-lg bg-slate-900">
              <Image
                src={data.image}
                alt={data.image_alt}
                fill
                sizes="(max-width: 768px) 100vw, 300px"
                className="object-cover"
              />
            </div>

            {/* Subtle 3D Fold Triangle Where Image Rises Above Navy Bar */}
            <span
              aria-hidden="true"
              className="hidden md:block absolute top-0 -right-3 w-0 h-0 border-b-[16px] border-b-[#031120] border-r-[12px] border-r-transparent"
            />
          </div>

          {/* Right Headline & Orange-Bordered Phone CTA */}
          <div className="flex-1 px-5 sm:px-8 lg:px-10 py-6 md:py-5 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6">
            <h3 className="font-display text-lg sm:text-xl lg:text-[23px] font-bold text-white text-center sm:text-left tracking-tight">
              {data.text}
            </h3>

            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href={data.phone_href}
              className="inline-flex items-center justify-center gap-3 rounded-[4px] border-[1.5px] border-[#E87A14] hover:bg-[#E87A14]/15 text-white px-6 py-3 text-sm sm:text-base font-bold transition-colors shrink-0"
            >
              <PhoneCall className="w-5 h-5 text-white shrink-0" strokeWidth={2} />
              <span className="whitespace-nowrap">{data.phone}</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
