"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import type { TestimonialsSectionData } from "../../types";

const EASE = [0.22, 1, 0.36, 1] as const;

function QuoteMarkSvg({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 32" fill="currentColor" className={className} aria-hidden="true">
      <path d="M10.5 14.5C13.8 14.5 16.5 17.2 16.5 20.5C16.5 23.8 13.8 26.5 10.5 26.5C6.8 26.5 4 23.4 4 18.8C4 11.4 8.7 5.2 15.6 2.5L17.4 6.2C12.7 8.1 10.1 11.2 9.8 14.6C10 14.5 10.3 14.5 10.5 14.5ZM29.5 14.5C32.8 14.5 35.5 17.2 35.5 20.5C35.5 23.8 32.8 26.5 29.5 26.5C25.8 26.5 23 23.4 23 18.8C23 11.4 27.7 5.2 34.6 2.5L36.4 6.2C31.7 8.1 29.1 11.2 28.8 14.6C29 14.5 29.3 14.5 29.5 14.5Z" />
    </svg>
  );
}

const slideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 48 : -48,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (dir: number) => ({
    x: dir > 0 ? -48 : 48,
    opacity: 0,
  }),
};

export default function Testimonials({
  data,
}: {
  data: TestimonialsSectionData;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  const items = data.items;
  const total = items.length;
  const current = items[activeIdx] ?? items[0];

  const handleNext = useCallback(() => {
    setDirection(1);
    setActiveIdx((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setActiveIdx((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    const intervalMs = data.autoplay_ms > 0 ? data.autoplay_ms : 3500;
    if (paused || total <= 1) return;
    const timer = window.setInterval(handleNext, intervalMs);
    return () => window.clearInterval(timer);
  }, [paused, total, data.autoplay_ms, handleNext]);

  return (
    <section
      id={data.id}
      className="py-8 sm:py-10 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Featured Painting Scene */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-2xl bg-slate-100 shadow-lg">
              <motion.div className="absolute inset-0" initial={{ scale: 1.16 }} whileInView={{ scale: 1 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 1.15, ease: EASE }}>
                <Image src={data.image} alt={data.image_alt} fill sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover" />
              </motion.div>
            </div>
          </motion.div>

          {/* Right Header + Animated Sliding Peach Testimonial Card */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-7 space-y-6"
          >
            <div>
              <div className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] text-[#0b1f3a]">
                {data.eyebrow}
              </div>
              <div className="mt-2 w-12 h-[3.5px] rounded-full bg-[#FFB800]" />

              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0b1f3a] leading-tight tracking-tight">
                  {data.title}{" "}
                  <span className="text-[#FF7A00]">{data.title_highlight}</span>{" "}
                  {data.title_end}
                </h2>

                {total > 1 ? <div className="flex items-center gap-2.5">
                  <motion.button
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.94 }}
                    type="button"
                    onClick={handlePrev}
                    aria-label={data.prev_aria}
                    className="w-10 h-10 rounded-full bg-[#f1f5f9] hover:bg-[#FF7A00] text-[#0b1f3a] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.94 }}
                    type="button"
                    onClick={handleNext}
                    aria-label={data.next_aria}
                    className="w-10 h-10 rounded-full bg-[#f1f5f9] hover:bg-[#FF7A00] text-[#0b1f3a] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div> : null}
              </div>

              <p className="mt-3 text-xs sm:text-sm text-[#475569] leading-relaxed max-w-lg">
                {data.subtitle}
              </p>
            </div>

            {/* Active Testimonial Peach Card with Smooth Slide & Swipe */}
            <div
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              className="relative rounded-2xl bg-[#FFF3E8] p-6 sm:p-8 overflow-hidden min-h-[240px] flex flex-col justify-between"
            >
              {/* Top-left accent line + solid orange quote mark */}
              <div className="flex items-center gap-3">
                <span className="w-8 h-[2px] bg-[#FF7A00]" />
                <QuoteMarkSvg className="w-7 h-7 text-[#FF7A00]" />
              </div>

              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeIdx}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.35, ease: EASE }}
                  drag={total > 1 ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -50) handleNext();
                    else if (info.offset.x > 50) handlePrev();
                  }}
                  className="mt-4 space-y-6 cursor-grab active:cursor-grabbing"
                >
                  <p className="text-[15px] sm:text-[17px] italic font-medium text-[#0b1f3a] leading-[1.65] relative z-10 max-w-xl">
                    &ldquo;{current.quote}&rdquo;
                  </p>

                  <div className="flex flex-wrap items-center gap-4 sm:gap-8 relative z-10">
                    <div className="flex items-center gap-3.5">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm shrink-0">
                        <Image
                          src={current.avatar}
                          alt={current.name}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <div className="font-display text-sm sm:text-base font-bold text-[#0b1f3a]">
                          {current.name}
                        </div>
                        <div className="text-xs text-[#475569]">
                          {current.role}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 text-[#FFB800]">
                      {Array.from({ length: current.rating }).map((_, sIdx) => (
                        <Star key={sIdx} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Bottom-right soft watermark closing quote */}
              <QuoteMarkSvg className="w-20 h-16 sm:w-24 sm:h-20 text-[#FF7A00]/15 absolute right-6 bottom-4 rotate-180 pointer-events-none" />
            </div>

            {/* Slide Indicator Dots */}
            {total > 1 ? (
              <div className="flex items-center gap-2 pt-1">
                {items.map((item, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => {
                        setDirection(idx > activeIdx ? 1 : -1);
                        setActiveIdx(idx);
                      }}
                      aria-label={`${data.dot_aria} ${idx + 1}`}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "w-7 bg-[#FF7A00]"
                          : "w-2 bg-slate-300 hover:bg-[#FF7A00]/50"
                      }`}
                    />
                  );
                })}
              </div>
            ) : null}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
