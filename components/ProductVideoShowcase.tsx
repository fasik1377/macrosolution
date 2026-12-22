"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CalendarCheck, Clock3, FileSpreadsheet, Play, Users, Video } from "lucide-react";
import { useLang } from "@/components/useLang";

const VIDEO_ID = "-QlOucHgUFA";
const highlightIcons = [FileSpreadsheet, Users, CalendarCheck, Clock3];

const copy = {
  en: {
    videoTitle: "PRIMUS HRMS Promo Video",
    badge: "Product video",
    titleBefore: "See",
    titleAfter: "in action",
    intro: "Watch how our PRIMUS HRMS & Payroll software automates payroll and simplifies HR management for businesses in Mauritius.",
    playLabel: "Play video:",
    watch: "Watch the demo",
    caption: "PRIMUS HRMS Promo",
    clickToPlay: "Click to play",
    highlights: [
      { label: "Automated payroll", text: "PAYE, CSG & NSF handled for you" },
      { label: "Employee management", text: "All staff records in one place" },
      { label: "Leave tracking", text: "Requests, balances & approvals" },
      { label: "Time & attendance", text: "Including biometric devices" },
    ],
  },
  fr: {
    videoTitle: "Vidéo de présentation PRIMUS HRMS",
    badge: "Vidéo produit",
    titleBefore: "Découvrez",
    titleAfter: "en action",
    intro: "Découvrez comment notre logiciel PRIMUS HRMS & Paie automatise la paie et simplifie la gestion RH des entreprises à Maurice.",
    playLabel: "Lire la vidéo :",
    watch: "Voir la démo",
    caption: "Présentation PRIMUS HRMS",
    clickToPlay: "Cliquez pour lire",
    highlights: [
      { label: "Paie automatisée", text: "PAYE, CSG et NSF gérés pour vous" },
      { label: "Gestion du personnel", text: "Tous les dossiers des employés au même endroit" },
      { label: "Suivi des congés", text: "Demandes, soldes et validations" },
      { label: "Temps et présences", text: "Y compris les pointeuses biométriques" },
    ],
  },
};

export default function ProductVideoShowcase() {
  const [playing, setPlaying] = useState(false);
  const reduceMotion = useReducedMotion();
  const lang = useLang();
  const t = copy[lang];
  const VIDEO_TITLE = t.videoTitle;
  const highlights = t.highlights.map((item, index) => ({ ...item, icon: highlightIcons[index] }));

  return (
    <section className="relative overflow-hidden py-14 text-white [perspective:2200px] md:py-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(77,159,255,0.28),transparent_45%),radial-gradient(circle_at_10%_90%,rgba(34,211,238,0.12),transparent_30%)]" />

      <div className="container relative z-10 mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-red-400/40 bg-red-500/15 px-4 py-1.5 text-sm font-semibold text-red-100">
            <Video size={16} className="text-red-400" /> {t.badge}
          </span>
          <h2 className="mt-5 text-3xl font-bold md:text-5xl">
            {t.titleBefore} <span className="bg-gradient-to-r from-cyan-200 to-white bg-clip-text text-transparent">PRIMUS</span> {t.titleAfter}
          </h2>
          <p className="mt-6 text-lg leading-8 text-white/75">
            {t.intro}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.88, rotateX: 18 }}
          whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative mx-auto mt-12 max-w-5xl"
        >
          {/* Animated glowing border */}
          <div className="absolute -inset-[3px] overflow-hidden rounded-[2.2rem]" aria-hidden="true">
            <motion.div
              animate={reduceMotion ? undefined : { transform: ["rotate(360deg)"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              className="absolute left-1/2 top-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,transparent_0deg,#22d3ee_60deg,#ffffff_90deg,#4d9fff_130deg,transparent_180deg,transparent_360deg)]"
            />
          </div>
          <div className="absolute -inset-10 -z-10 rounded-[3rem] bg-cyan-400/20 blur-3xl" aria-hidden="true" />

          <div className="relative overflow-hidden rounded-[2rem] bg-[#020b3a] shadow-[0_40px_120px_rgba(0,0,0,0.45)]">
            {/* Window bar */}
            <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-5 py-3">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-yellow-300" />
              <span className="h-3 w-3 rounded-full bg-green-400" />
              <span className="ml-3 truncate text-sm font-medium text-white/60">{VIDEO_TITLE}</span>
            </div>

            <div className="relative aspect-video">
              {playing ? (
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`}
                  title={VIDEO_TITLE}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  aria-label={`${t.playLabel} ${VIDEO_TITLE}`}
                  className="group absolute inset-0 h-full w-full cursor-pointer outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-cyan-300"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- remote YouTube thumbnail, no optimization needed */}
                  <img
                    src={`https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-[#020b3a]/85 via-[#020b3a]/25 to-transparent transition group-hover:from-[#020b3a]/70" />

                  {/* Pulsing play button */}
                  <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                    {!reduceMotion &&
                      [0, 0.8].map((delay) => (
                        <motion.span
                          key={delay}
                          aria-hidden="true"
                          className="absolute inset-0 rounded-full border-2 border-white/70"
                          animate={{ opacity: [0.8, 0], transform: ["scale(1)", "scale(1.9)"] }}
                          transition={{ duration: 1.8, repeat: Infinity, delay, ease: "easeOut" }}
                        />
                      ))}
                    <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white text-[#0000FF] shadow-[0_20px_60px_rgba(0,0,0,0.4)] transition duration-300 group-hover:scale-110 group-hover:bg-cyan-100 md:h-24 md:w-24">
                      <Play size={36} className="ml-1 fill-current" />
                    </span>
                  </span>

                  <span className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-left md:bottom-7 md:left-7 md:right-7">
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200">{t.watch}</span>
                      <span className="mt-1 block text-lg font-bold md:text-2xl">{t.caption}</span>
                    </span>
                    <span className="hidden rounded-full bg-black/40 px-3 py-1 text-sm font-semibold backdrop-blur sm:inline-block">{t.clickToPlay}</span>
                  </span>
                </button>
              )}
            </div>
          </div>
        </motion.div>

        <div className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start gap-3 rounded-2xl border border-white/12 bg-white/8 p-4 backdrop-blur-xl"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-blue to-button-blue">
                  <Icon size={20} />
                </span>
                <span>
                  <span className="block font-semibold">{item.label}</span>
                  <span className="mt-1 block text-sm leading-6 text-white/65">{item.text}</span>
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
