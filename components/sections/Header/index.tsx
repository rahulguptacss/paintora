"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, PhoneCall, X } from "lucide-react";
import type { HeaderData } from "../../types";

export default function Header({ data }: { data: HeaderData }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(data.links[0]?.href ?? "#home");
  const [scrolled, setScrolled] = useState(false);
  const isClickScrolling = useRef(false);

  const scrollTo = (href: string) => {
    if (!href.startsWith("#")) return;
    setActive(href);
    isClickScrolling.current = true;
    setOpen(false);
    const id = href.slice(1);

    if (id === (data.links[0]?.href ?? "#home").replace("#", "")) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const el = document.getElementById(id);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
    }
    window.history.replaceState(null, "", href);
    window.setTimeout(() => {
      isClickScrolling.current = false;
    }, 800);
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
      if (isClickScrolling.current) return;
      const marker = window.scrollY + 130;
      for (let i = data.links.length - 1; i >= 0; i--) {
        const href = data.links[i].href;
        const el = document.getElementById(href.replace("#", ""));
        if (el && el.offsetTop <= marker) {
          setActive(href);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [data.links]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className={`sticky top-0 z-50 w-full transition-all duration-200 h-[76px] flex items-center ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm"
            : "bg-white border-b border-slate-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between gap-4">
          {/* Left Logo */}
          <a
            href={data.links[0]?.href ?? "#home"}
            onClick={(e) => {
              e.preventDefault();
              scrollTo(data.links[0]?.href ?? "#home");
            }}
            className="flex items-center shrink-0"
          >
            <img
              src={data.logo}
              alt={data.logo_text}
              className="h-12 sm:h-14 w-auto object-contain"
            />
          </a>

          {/* Center Nav Links */}
          <nav className="hidden xl:flex items-center gap-6">
            {data.links.map((link) => {
              const isActive = active === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href);
                  }}
                  className={`group relative py-2 text-[13.5px] font-semibold whitespace-nowrap transition-colors ${
                    isActive
                      ? "text-[#FF7A00]"
                      : "text-[#0b1f3a] hover:text-[#FF7A00]"
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive ? (
                    <motion.span
                      layoutId="paintora-nav-rule"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#FF7A00] rounded-full"
                    />
                  ) : (
                    <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#FF7A00] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200 rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Vertical Divider + Two-Line Phone Pill + Orange Contact CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <span
              aria-hidden="true"
              className="hidden xl:block h-7 w-px bg-slate-200 mr-1"
            />

            <motion.a
              href={data.phone_href}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="hidden sm:inline-flex items-center gap-2.5 rounded-full border border-[#0b1f3a]/35 hover:border-[#FF7A00] bg-white px-4 py-1.5 transition-colors group"
            >
              <PhoneCall className="w-4 h-4 text-[#0b1f3a] group-hover:text-[#FF7A00] transition-colors shrink-0" />
              <div className="leading-tight text-left">
                <span className="block text-[12.5px] font-extrabold text-[#0b1f3a]">
                  {data.phone}
                </span>
                <span className="block text-[10px] font-medium text-slate-600">
                  {data.phone_label}
                </span>
              </div>
            </motion.a>

            <motion.a
              href={data.button_href}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(data.button_href);
              }}
              className="hidden lg:inline-flex items-center gap-2 rounded-full bg-[#FF7A00] hover:bg-[#e56d00] text-white px-5 py-2.5 text-xs font-bold shadow-sm transition-colors"
            >
              <span>{data.button_text}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.a>

            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-label={open ? data.close_aria : data.menu_toggle_aria}
              aria-expanded={open}
              className="xl:hidden flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-[#0b1f3a] cursor-pointer"
            >
              {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Responsive Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-[#0b1f3a]/50 backdrop-blur-xs xl:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ type: "spring", damping: 24, stiffness: 280 }}
              className="fixed top-[82px] inset-x-4 max-w-md mx-auto z-50 rounded-2xl bg-white border border-slate-200 shadow-2xl p-5 xl:hidden max-h-[calc(100vh-100px)] overflow-y-auto"
            >
              <nav className="divide-y divide-slate-100">
                {data.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className={`flex items-center justify-between py-3 text-sm font-semibold ${
                      active === link.href ? "text-[#FF7A00]" : "text-[#0b1f3a]"
                    }`}
                  >
                    <span>{link.name}</span>
                    <ArrowRight className="w-4 h-4 text-[#FF7A00]" />
                  </a>
                ))}
              </nav>

              <div className="pt-4 mt-2 border-t border-slate-100 space-y-2.5">
                <a
                  href={data.phone_href}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#0b1f3a]/25 py-2.5 text-xs font-bold text-[#0b1f3a]"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-[#FF7A00]" />
                  <span>{data.phone}</span>
                </a>
                <a
                  href={data.button_href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(data.button_href);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#FF7A00] text-white px-5 py-2.5 text-xs font-bold"
                >
                  <span>{data.button_text}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
