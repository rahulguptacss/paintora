"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GallerySectionData } from "../../types";

const EASE = [0.22, 1, 0.36, 1] as const;

function TwoToneRollerIcon({ className = "w-4 h-4" }: { className?: string }) {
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

export default function Gallery({ data }: { data: GallerySectionData }) {
  const [visibleCount, setVisibleCount] = useState(8);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const visibleItems = data.items.slice(0, visibleCount);
  const hasMore = visibleCount < data.items.length;
  const total = data.items.length;

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + total) % total
    );
  }, [total]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % total));
  }, [total]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") showPrev();
      else if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  // Group visible items into 4 staggered masonry columns on desktop while tracking original index
  const indexedItems = visibleItems.map((item, idx) => ({ item, idx }));
  const columns = [0, 1, 2, 3].map((colIdx) =>
    indexedItems.filter(({ idx }) => idx % 4 === colIdx)
  );

  const activeItem =
    selectedIndex !== null ? data.items[selectedIndex] : null;

  return (
    <section id={data.id} className="py-8 sm:py-10 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Left-Aligned Header matching Screenshot */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="max-w-2xl mb-6 sm:mb-8"
        >
          <div className="inline-flex items-center gap-2 rounded-md bg-[#FFF3E8] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#0b1f3a] mb-3.5">
            <TwoToneRollerIcon className="w-4 h-4 shrink-0" />
            <span>{data.eyebrow}</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0b1f3a] leading-[1.14] tracking-tight">
            {data.title}{" "}
            <span className="text-[#FF7A00]">{data.title_highlight}</span>
          </h2>

          <div className="mt-3 w-14 h-[4px] rounded-full bg-[#FFB800]" />

          <p className="mt-4 text-xs sm:text-sm text-[#475569] leading-relaxed">
            {data.subtitle}
          </p>
        </motion.div>

        {/* 4-Column Staggered Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
          {columns.map((colItems, colIdx) => (
            <div
              key={colIdx}
              className={`flex flex-col gap-5 ${
                colIdx % 2 === 1 ? "lg:mt-10" : ""
              }`}
            >
              {colItems.map(({ item, idx }, rowIdx) => {
                const animDelay = (colIdx + rowIdx * 2) * 0.06;
                return (
                  <motion.button
                    key={item.label}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    aria-label={`${data.open_aria} ${item.label}`}
                    initial={{ opacity: 0, y: 56 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.5, delay: animDelay, ease: EASE }}
                    whileHover={{ y: -4 }}
                    className="group relative aspect-[4/4.4] w-full overflow-hidden bg-slate-100 shadow-sm cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-[#FF7A00]"
                  >
                    <motion.span className="absolute inset-0 block" initial={{ scale: 1.14 }} whileInView={{ scale: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1.05, ease: EASE }}>
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </motion.span>
                    <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-[#0b1f3a]/80 via-[#0b1f3a]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-xs font-semibold text-white">
                        {item.label}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Load More Button when more than 8 images exist */}
        {hasMore ? (
          <div className="mt-10 flex justify-center">
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setVisibleCount((prev) => prev + 8)}
              className="rounded-full bg-[#FF7A00] hover:bg-[#e56d00] text-white px-8 py-3 text-xs sm:text-sm font-bold uppercase tracking-wide shadow-md shadow-[#FF7A00]/20 transition-colors cursor-pointer"
            >
              {data.load_more}
            </motion.button>
          </div>
        ) : null}
      </div>

      {/* Lightbox Popup Modal with Prev / Next */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-[#05182d]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label={data.close_aria}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 w-10 h-10 rounded-full bg-white/15 hover:bg-[#FF7A00] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Prev Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label={data.prev_aria}
              className="absolute left-2 sm:left-6 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/15 hover:bg-[#FF7A00] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Active Image Frame */}
            <motion.div
              key={selectedIndex}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-fit max-w-[90vw] flex flex-col items-center"
            >
              <div className="rounded-xl overflow-hidden shadow-2xl">
                <img
                  src={activeItem.image}
                  alt={activeItem.alt}
                  className="max-h-[78vh] max-w-[90vw] w-auto h-auto block object-contain"
                />
              </div>

              <div className="mt-3 flex items-center justify-between gap-6 w-full px-1 text-white">
                <span className="text-sm font-semibold">{activeItem.label}</span>
                <span className="text-xs font-medium text-white/75 shrink-0">
                  {selectedIndex + 1} / {total}
                </span>
              </div>
            </motion.div>

            {/* Next Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label={data.next_aria}
              className="absolute right-2 sm:right-6 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/15 hover:bg-[#FF7A00] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
