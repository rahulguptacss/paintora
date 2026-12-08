
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, PaintRoller, Star } from "lucide-react";
import AnimatedCounter from "../../ui/AnimatedCounter";
import type { HeroSectionData } from "../../types";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero({ data }: { data: HeroSectionData }) {
  const scrollTo = (href: string) => {
    const el = document.getElementById(href.slice(1));

    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 76;

      window.scrollTo({
        top: Math.max(0, y),
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id={data.id}
      className="relative w-full overflow-hidden bg-white"
    >
      <div className="relative mx-auto w-full max-w-[1920px] lg:h-[calc(100svh-76px)] lg:min-h-[540px] lg:max-h-[760px]">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="relative z-20 flex w-full flex-col justify-center px-5 py-8 sm:px-8 sm:py-10 lg:h-full lg:w-[53%] lg:px-8 lg:py-6 xl:px-12 2xl:px-14"
        >

          {/* Eyebrow */}
          <div className="mb-3.5 xl:mb-4">
            <div className="inline-flex items-center gap-2 rounded-xl bg-[#f8f2eb] px-3.5 py-2 text-xs font-bold uppercase text-[#102b46] sm:text-sm xl:px-4 xl:py-2.5 xl:text-base">
              <PaintRoller className="h-4 w-4 text-[#ff7800] xl:h-5 xl:w-5" />
              {data.eyebrow}
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="font-display text-[32px] font-extrabold leading-[1.1] tracking-[-0.035em] text-[#102b46] sm:text-[44px] lg:text-[clamp(30px,3.4vw,62px)]">

            <span className="block">
              {data.title_start}
            </span>

            <span className="relative mb-3 inline-block text-[#ff7100]">
              {data.title_highlight}

              {/* Orange Brush Underline */}
              <svg
                aria-hidden="true"
                viewBox="0 0 300 12"
                preserveAspectRatio="none"
                className="absolute -bottom-2 left-0 h-[7px] w-[43%] xl:h-[10px]"
              >
                <path
                  d="M2 7C60 0 240 0 298 6C260 12 50 12 2 7Z"
                  fill="#ff7800"
                />
              </svg>
            </span>

            <span className="block">
              {data.title_end}
            </span>

          </h1>

          {/* Bottom Content */}
          <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center lg:gap-5 xl:mt-7 xl:gap-7">

            {/* Customer Review Card */}
            <motion.div
              whileHover={{ y: -4 }}
              className="w-full shrink-0 rounded-[20px] bg-[#f8f2eb] p-4 sm:w-[205px] lg:w-[185px] xl:w-[225px] xl:p-5 2xl:w-[255px] 2xl:p-6"
            >

              {/* Avatars */}
              <div className="mb-3 flex items-center -space-x-2">
                {data.avatars.map((avatar, idx) => (
                  <div
                    key={idx}
                    className="relative h-9 w-9 overflow-hidden rounded-full border-2 border-white bg-slate-200 xl:h-11 xl:w-11"
                  >
                    <Image
                      src={avatar}
                      alt={`Customer ${idx + 1}`}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                ))}

                {/* Google Logo */}
                <div className="relative flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-white xl:h-11 xl:w-11">
                  <svg viewBox="0 0 48 48" className="h-5 w-5 xl:h-6 xl:w-6">
                    <path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5h6.7c3.9-3.6 6-8.9 6-14.9z" />
                    <path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.7-5c-1.8 1.2-4.1 2-6.8 2-5.3 0-9.8-3.6-11.4-8.4H5.7v5.2A20 20 0 0 0 24 44z" />
                    <path fill="#FBBC05" d="M12.6 27.7a12 12 0 0 1 0-7.4v-5.2H5.7a20 20 0 0 0 0 17.8z" />
                    <path fill="#EA4335" d="M24 11.9c3 0 5.7 1 7.8 3.1l5.8-5.8A19.3 19.3 0 0 0 24 4 20 20 0 0 0 5.7 15.1l6.9 5.2C14.2 15.5 18.7 11.9 24 11.9z" />
                  </svg>
                </div>
              </div>

              {/* Counter */}
              <div className="font-display text-3xl font-extrabold leading-none text-[#102b46] xl:text-4xl 2xl:text-5xl">
                <AnimatedCounter value={data.stat_value} />
                +
              </div>

              <p className="mt-1.5 text-xs font-medium leading-snug text-[#20252b] xl:text-sm 2xl:text-base">
                {data.stat_label}
              </p>

              {/* Stars */}
              <div className="mt-2.5 flex items-center gap-1 text-[#ff7800]">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="h-4 w-4 fill-current xl:h-5 xl:w-5"
                  />
                ))}
              </div>
            </motion.div>

            {/* Vertical Divider */}
            <div className="hidden h-[155px] w-px shrink-0 bg-[#dedede] sm:block xl:h-[175px]" />

            {/* Description & CTA */}
            <div className="min-w-0 flex-1 space-y-4 xl:space-y-5">

              <p className="max-w-[420px] text-[14px] font-medium leading-[1.6] text-[#333333] xl:text-[16px] 2xl:text-[18px]">
                {data.description}
              </p>

              <motion.a
                href={data.button_href}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={(e) => {
                  if (data.button_href.startsWith("#")) {
                    e.preventDefault();
                    scrollTo(data.button_href);
                  }
                }}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#ff7100] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#e56700] xl:px-6 xl:py-3.5 xl:text-base"
              >
                {data.button_text}
                <ArrowRight className="h-5 w-5" />
              </motion.a>

            </div>
          </div>
        </motion.div>

        {/* RIGHT SIDE IMAGE */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="relative h-[320px] w-full sm:h-[400px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[55%]"
        >

          {/* Main Painter Image */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: undefined }}
          >
            <Image
              src={data.image}
              alt={data.image_alt}
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 55vw"
              className="object-cover object-center lg:object-right"
            />
          </div>

          {/* Desktop Stepped Diagonal Shape */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 800"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-10 hidden h-full w-full lg:block"
          >

            {/* White Mask */}
            <path
              d="
                M 0 0
                L 390 0
                L 350 84
                L 220 84
                L 75 436
                L 140 436
                L 0 800
                Z
              "
              fill="#ffffff"
            />

            {/* Top Orange Strip */}
            <polygon
              points="390,0 460,0 420,84 350,84"
              fill="#ff7800"
            />

            {/* Bottom Orange Strip */}
            <polygon
              points="38,704 108,704 70,800 0,800"
              fill="#ff7800"
            />

          </svg>

        </motion.div>

      </div>
    </section>
  );
}
