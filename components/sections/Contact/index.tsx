"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  Pencil,
  Phone,
  Send,
  User,
} from "lucide-react";
import type { ContactSectionData } from "../../types";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Contact({ data }: { data: ContactSectionData }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || !message.trim()) {
      setError(data.error_required);
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
    setError("");
    setSubmitted(false);
  };

  const labelCls =
    "block text-[11px] sm:text-xs font-bold uppercase tracking-wide text-[#0b1f3a] mb-1.5";
  const fieldWrap =
    "relative flex items-center rounded-md bg-white border border-slate-300 focus-within:border-[#FFB800] focus-within:ring-2 focus-within:ring-[#FFB800]/20 transition-all";
  const inputCls =
    "w-full bg-transparent pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-[#0b1f3a] placeholder:text-slate-400 focus:outline-none";

  return (
    <section id={data.id} className="pt-8 sm:pt-10 pb-16 sm:pb-20 bg-[#fcfcfd] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Eyebrow, Heading with Highlight Underline, Map */}
          <motion.div
            initial={{ opacity: 0, y: 56 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-6 flex flex-col justify-between gap-6"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-md bg-[#FFF3E8] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#0b1f3a] mb-4">
                <span className="w-5 h-5 rounded-full bg-[#FFB800] flex items-center justify-center shrink-0">
                  <Phone className="w-2.5 h-2.5 text-[#0b1f3a] fill-[#0b1f3a]" />
                </span>
                <span>{data.eyebrow}</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0b1f3a] leading-[1.15] uppercase tracking-tight">
                <span>{data.title} </span>
                {data.title_underline ? (
                  <span className="relative inline-block">
                    <span>{data.title_underline}</span>
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-0.5 h-[5px] rounded-full bg-[#FFB800]"
                    />
                  </span>
                ) : null}
                <span className="block mt-1">{data.title_highlight}</span>
              </h2>

              <div className="mt-4 w-14 h-[4px] rounded-full bg-[#FFB800]" />
            </div>

            <div className="relative h-[260px] sm:h-[300px] w-full rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-slate-100">
              {data.map_open_label && data.map_open_href ? (
                <a
                  href={data.map_open_href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-md bg-white/95 hover:bg-white text-[#0b1f3a] px-3 py-1.5 text-xs font-semibold shadow-sm border border-slate-200 hover:border-[#FFB800] transition-colors"
                >
                  <span>{data.map_open_label}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#0b1f3a]" />
                </a>
              ) : null}

              <iframe
                src={data.map_embed}
                title={data.map_title}
                loading="lazy"
                className="w-full h-full border-0"
              />
            </div>
          </motion.div>

          {/* Right Column: Elevated White Contact Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 56 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-6 rounded-2xl bg-white border border-slate-100 shadow-[0_12px_40px_rgba(11,31,58,0.08)] p-6 sm:p-8 flex flex-col justify-center"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="py-10 text-center space-y-3"
                >
                  <CheckCircle2 className="w-12 h-12 text-[#FFB800] mx-auto" />
                  <h4 className="font-display text-xl font-bold text-[#0b1f3a]">
                    {data.success_title}
                  </h4>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    {data.success_message}
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-3 rounded-md bg-[#FFB800] hover:bg-[#f0ac00] text-[#0b1f3a] px-6 py-2.5 text-xs font-bold uppercase cursor-pointer transition-colors"
                  >
                    {data.reset_button}
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-4"
                >
                  <div>
                    <label htmlFor="contact-name" className={labelCls}>
                      {data.name_label || "NAME"}{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <div className={fieldWrap}>
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={data.name_placeholder}
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-email" className={labelCls}>
                      {data.email_label || "EMAIL"}{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <div className={fieldWrap}>
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={data.email_placeholder}
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className={labelCls}>
                      {data.phone_label || "PHONE"}{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <div className={fieldWrap}>
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                      <input
                        id="contact-phone"
                        type="tel"
                        inputMode="numeric"
                        value={phone}
                        onChange={(e) =>
                          setPhone(e.target.value.replace(/\D/g, ""))
                        }
                        placeholder={data.phone_placeholder}
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className={labelCls}>
                      {data.message_label || "DETAILS MESSAGE"}{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <div className="relative rounded-md bg-white border border-slate-300 focus-within:border-[#FFB800] focus-within:ring-2 focus-within:ring-[#FFB800]/20 transition-all">
                      <Pencil className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={data.message_placeholder}
                        className="w-full bg-transparent pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-[#0b1f3a] placeholder:text-slate-400 focus:outline-none resize-y min-h-[108px]"
                      />
                    </div>
                  </div>

                  {error ? (
                    <p className="text-xs font-semibold text-red-600">{error}</p>
                  ) : null}

                  <motion.button
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.99 }}
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#FFB800] hover:bg-[#f0ac00] text-[#0b1f3a] px-6 py-3.5 text-xs sm:text-sm font-extrabold uppercase tracking-wide shadow-sm transition-colors cursor-pointer"
                  >
                    <span>{data.submit_button}</span>
                    <Send className="w-4 h-4 fill-[#0b1f3a]" />
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
