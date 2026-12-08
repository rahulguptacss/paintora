"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import type { FooterData, LinkType } from "../../types";

const EASE = [0.22, 1, 0.36, 1] as const;

function renderSocial(name: string, className = "w-4 h-4") {
  switch (name.toLowerCase()) {
    case "facebook":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M15.12 5.32H17V2.14A26.11 26.11 0 0 0 14.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V7.05c0-1.05.28-1.73 1.76-1.73Z" />
        </svg>
      );
    case "dribble":
    case "dribbble":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9.5" />
          <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />
        </svg>
      );
    case "instagram":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="18" height="18" x="3" y="3" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "linkedin":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case "youtube":
    default:
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
        </svg>
      );
  }
}

export default function Footer({
  data,
  menuLinks,
}: {
  data: FooterData;
  menuLinks: LinkType[];
}) {
  const links = data.quick_links?.length ? data.quick_links : menuLinks;

  const scrollTo = (href: string) => {
    if (!href.startsWith("#")) return;
    const el = document.getElementById(href.slice(1));
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#05182d] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-6 pb-10">
        {/* Top Row: Logo + Named Socials */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4 sm:pb-5 border-b border-white/25"
        >
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#home");
            }}
            className="h-12 flex items-center shrink-0"
          >
            <img
              src={data.logo}
              alt={data.logo_text}
              className="h-12 w-auto object-contain scale-[1.45] sm:scale-[1.55] origin-center sm:origin-left"
            />
          </a>

          <div className="flex flex-nowrap items-center justify-center gap-2.5 min-[375px]:gap-3.5 sm:gap-8 text-[11px] sm:text-[13px] font-medium text-white/95">
            {data.socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 sm:gap-2 whitespace-nowrap hover:text-[#FF7A00] transition-colors"
              >
                {renderSocial(s.name, "w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0")}
                <span>{s.name}</span>
              </a>
            ))}
          </div>
        </motion.div>

        {/* Middle Row: Top Links | Vertical Divider | LET'S TALK With Us & Pill Contacts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 pt-9 pb-3 items-stretch">
          {/* Left Column: Top Links */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="lg:col-span-4 lg:pr-10 lg:border-r lg:border-white/30 flex flex-col justify-center"
          >
            <h4 className="font-display text-[15px] font-bold text-white leading-snug mb-5 max-w-[72px]">
              {data.quick_links_title}
            </h4>
            <ul className="grid grid-flow-col grid-rows-4 gap-x-8 gap-y-3 text-[13px] text-white/90">
              {links.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      if (link.href.startsWith("#")) {
                        e.preventDefault();
                        scrollTo(link.href);
                      }
                    }}
                    className="inline-block hover:text-[#FF7A00] hover:translate-x-1 transition-all"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right Column: LET'S TALK With Us + 3 Pill Contact Buttons */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="lg:col-span-8 lg:pl-12 flex flex-col justify-center space-y-8 sm:space-y-10"
          >
            <a
              href={data.headline_href}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(data.headline_href);
              }}
              className="flex items-center justify-between gap-4 group w-full"
            >
              <span className="font-display font-extrabold tracking-tight leading-none">
                <span className="text-4xl sm:text-6xl lg:text-[68px] xl:text-[74px] text-white uppercase">
                  {data.headline}
                </span>{" "}
                <span className="text-2xl sm:text-4xl lg:text-[42px] xl:text-[46px] text-[#FF7A00] font-bold">
                  {data.headline_highlight}
                </span>
              </span>
              <ArrowUpRight
                className="w-11 h-11 sm:w-16 sm:h-16 lg:w-[72px] lg:h-[72px] text-[#FF7A00] shrink-0 group-hover:translate-x-1.5 group-hover:-translate-y-1.5 transition-transform duration-300"
                strokeWidth={2.5}
              />
            </a>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
              <motion.a
                whileHover={{ y: -2 }}
                href={data.phone_href}
                className="rounded-full border border-white/40 hover:border-[#FF7A00] bg-transparent px-5 py-3 flex items-center justify-center gap-3 text-[13px] font-medium text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-[#FF7A00] fill-[#FF7A00] shrink-0" />
                <span className="truncate">{data.phone}</span>
              </motion.a>

              <motion.a
                whileHover={{ y: -2 }}
                href={data.email_href}
                className="rounded-full border border-white/40 hover:border-[#FF7A00] bg-transparent px-5 py-3 flex items-center justify-center gap-3 text-[13px] font-medium text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#FF7A00] shrink-0" />
                <span className="truncate">{data.email}</span>
              </motion.a>

              <motion.div
                whileHover={{ y: -2 }}
                className="rounded-full border border-white/40 hover:border-[#FF7A00] bg-transparent px-5 py-2.5 flex items-center justify-center gap-3 text-[12px] leading-snug font-medium text-white transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#FF7A00] shrink-0" />
                <span className="text-left line-clamp-2">{data.address}</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Orange Copyright Bar */}
      <div className="bg-[#FF8800] text-[#0b1f3a]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3.5 flex items-center justify-center text-[11px] min-[375px]:text-[11.5px] sm:text-[13px]">
          <p className="font-medium text-center whitespace-nowrap">
            {data.copyright}
            {data.powered_by?.name ? (
              <>
                {" "}
                <a
                  href={data.powered_by.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-bold hover:opacity-80 transition-opacity"
                >
                  {data.powered_by.name}
                </a>
              </>
            ) : null}
          </p>
        </div>
      </div>
    </footer>
  );
}
