"use client";

import { motion } from "framer-motion";
import { Building2, Sparkles } from "lucide-react";
import { useRef, type CSSProperties } from "react";

import { usePauseWhenOffscreen } from "@/components/usePauseWhenOffscreen";
import { useLang } from "@/components/useLang";

const clients = [
  {
    name: "The New India Assurance",
    mark: "N",
    sector: "Insurance",
    accent: "from-[#0b5ed7] via-[#2563eb] to-[#38bdf8]",
  },
  {
    name: "Pearle Beach Resort & Spa",
    mark: "P",
    sector: "Resort & Spa",
    accent: "from-[#0f766e] via-[#14b8a6] to-[#67e8f9]",
  },
  {
    name: "SICOM",
    mark: "S",
    sector: "Insurance",
    accent: "from-[#7c3aed] via-[#2563eb] to-[#93c5fd]",
  },
  {
    name: "SBI Mauritius",
    mark: "S",
    sector: "Banking",
    accent: "from-[#075985] via-[#0284c7] to-[#7dd3fc]",
  },
  {
    name: "Ace Scaffolding",
    mark: "A",
    sector: "Framework & Scaffoldings",
    accent: "from-[#14532d] via-[#16a34a] to-[#86efac]",
  },
  {
    name: "C Sky Financial Services",
    mark: "C",
    sector: "Accounting Firm",
    accent: "from-[#581c87] via-[#9333ea] to-[#d8b4fe]",
  },
];

const track = [...clients, ...clients];

const copy = {
  en: {
    eyebrow: "Our Clients",
    title: "Organisations That Trust Us",
    intro:
      "We are proud to serve leading organisations across Mauritius with reliable software, infrastructure and technology support.",
    partner: "Trusted Partner",
    sectorLabel: "Sector",
    verified: "Verified",
    sectors: clients.map((client) => client.sector),
  },
  fr: {
    eyebrow: "Nos clients",
    title: "Ils nous font confiance",
    intro:
      "Nous sommes fiers d'accompagner des organisations de premier plan à Maurice avec des logiciels, une infrastructure et un support technologique fiables.",
    partner: "Partenaire de confiance",
    sectorLabel: "Secteur",
    verified: "Vérifié",
    sectors: ["Assurance", "Hôtel & spa", "Assurance", "Banque", "Coffrage & échafaudage", "Cabinet comptable"],
  },
};

export default function Clients3DSlider() {
  const sectionRef = useRef<HTMLElement>(null);
  usePauseWhenOffscreen(sectionRef);
  const lang = useLang();
  const t = copy[lang];

  return (
    <section ref={sectionRef} className="relative overflow-hidden py-16 text-white md:py-24">
      <motion.div
        aria-hidden="true"
        animate={{ transform: ["rotate(0deg)", "rotate(360deg)"] }}
        transition={{ duration: 44, repeat: Infinity, ease: "linear" }}
        className="absolute left-1/2 top-1/2 h-[56rem] w-[56rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/6"
      />

      <div className="container relative z-10 mx-auto px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.34em] text-cyan-300">
            {t.eyebrow}
          </p>
          <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
            {t.title}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/74">
            {t.intro}
          </p>
        </div>

        {/* CSS marquee (GPU-composited): pauses on hover and while the section is off-screen */}
        <div className="relative mt-12 overflow-hidden [perspective:2000px] md:mt-16">
          <div className="ms-marquee flex w-max gap-5 px-3 py-6 [transform-style:preserve-3d]" style={{ animationDuration: "48s" }}>
            {track.map((client, index) => {
              const delay = (index % clients.length) * 0.18;

              return (
                <article
                  key={`${client.name}-${index}`}
                  aria-hidden={index >= clients.length ? true : undefined}
                  style={{ animationName: "ms-client-float", animationDuration: "11.5s", animationDelay: `${-delay * 4}s`, "--tilt": index % 2 === 0 ? "-6deg" : "6deg" } as CSSProperties}
                  className={`ms-anim group relative flex min-h-[235px] w-[min(78vw,255px)] shrink-0 overflow-hidden rounded-[1.45rem] border border-white/22 bg-gradient-to-br ${client.accent} p-4 shadow-[0_26px_90px_rgba(0,0,0,0.24)] transition-[translate,scale] duration-300 [transform-style:preserve-3d] hover:-translate-y-4 hover:scale-105`}
                >
                  <motion.div
                    animate={{ opacity: [0.24, 0.36, 0.24] }}
                    transition={{ duration: 12.4, repeat: Infinity, ease: "easeInOut", delay, times: [0, 0.62, 1] }}
                    className="absolute inset-0 bg-[radial-gradient(circle_at_24%_18%,rgba(255,255,255,0.34),transparent_36%),radial-gradient(circle_at_82%_78%,rgba(255,255,255,0.16),transparent_42%)]"
                  />
                  <div className="absolute inset-[1px] rounded-[1.35rem] bg-[linear-gradient(145deg,rgba(255,255,255,0.18),rgba(255,255,255,0.035)_28%,rgba(1,8,20,0.2)_100%)]" />
                  <motion.div
                    animate={{ opacity: [0.22, 0.5, 0.22], transform: ["scale(0.98)", "scale(1.01)", "scale(0.98)"] }}
                    transition={{ duration: 12.4, repeat: Infinity, ease: "easeInOut", delay, times: [0, 0.18, 1] }}
                    className="absolute inset-[1px] rounded-[1.35rem] border border-cyan-100/10"
                  />
                  <motion.div
                    animate={{ opacity: [0, 0.24, 0], transform: ["translateX(-135%) skewX(0deg)", "translateX(35%) skewX(-8deg)", "translateX(130%) skewX(0deg)"] }}
                    transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay, times: [0, 0.22, 1] }}
                    className="absolute inset-y-0 left-0 w-20 bg-[linear-gradient(90deg,transparent,rgba(158,216,255,0.16),transparent)]"
                  />
                  <motion.div
                    animate={{ opacity: [0.22, 0.28, 0], transform: ["translateX(0px) translateY(0px) scale(0.95)", "translateX(0px) translateY(0px) scale(1)", "translateX(-42px) translateY(-8px) scale(0.86)"] }}
                    transition={{ duration: 6.4, repeat: Infinity, ease: "easeInOut", delay, times: [0, 0.62, 1] }}
                    className="absolute -right-8 top-4 h-24 w-24 rounded-full bg-cyan-200/14 blur-2xl"
                  />
                  <motion.div
                    animate={{ opacity: [0.14, 0.2, 0], transform: ["translateX(0px) translateY(0px) scale(0.95)", "translateX(0px) translateY(0px) scale(1)", "translateX(-30px) translateY(4px) scale(0.84)"] }}
                    transition={{ duration: 6.4, repeat: Infinity, ease: "easeInOut", delay: delay + 0.08, times: [0, 0.62, 1] }}
                    className="absolute bottom-4 left-4 h-20 w-20 rounded-full bg-sky-300/10 blur-2xl"
                  />
                  <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(196,233,255,0.8),transparent)]" />

                  <div className="relative z-10 flex h-full w-full flex-col justify-between [transform-style:preserve-3d]">
                    <div className="flex items-start justify-between gap-4">
                      <motion.div
                        initial={{ x: 26, scale: 0.7, rotate: -16 }}
                        animate={{ transform: ["translateX(10px) translateY(7px) scale(0.92) rotate(-6deg)", "translateX(0px) translateY(-4px) scale(1.04) rotate(3deg)", "translateX(-4px) translateY(0px) scale(0.98) rotate(0deg)", "translateX(0px) translateY(-3px) scale(1.02) rotate(4deg)", "translateX(-8px) translateY(-5px) scale(0.94) rotate(5deg)"] }}
                        transition={{ duration: 11.5, repeat: Infinity, ease: "easeInOut", delay, times: [0, 0.24, 0.5, 0.76, 1] }}
                        className="relative flex h-14 w-14 items-center justify-center rounded-[0.95rem] border border-cyan-100/16 bg-white/12 shadow-[0_16px_34px_rgba(0,0,0,0.18)] [transform:translateZ(30px)]"
                      >
                        <div className="absolute inset-1 rounded-[0.95rem] bg-[linear-gradient(145deg,rgba(255,255,255,0.24),rgba(255,255,255,0.06))]" />
                        <span className="relative text-xl font-black text-white drop-shadow-[0_8px_18px_rgba(15,23,42,0.26)]">
                          {client.mark}
                        </span>
                      </motion.div>

                      <motion.div
                        initial={{ x: 18, scale: 0.7 }}
                        animate={{ transform: ["translateX(7px) translateY(6px) scale(0.92)", "translateX(0px) translateY(-3px) scale(1.03)", "translateX(-3px) translateY(0px) scale(0.97)", "translateX(0px) translateY(-2px) scale(1.01)", "translateX(-7px) translateY(-4px) scale(0.94)"] }}
                        transition={{ duration: 11.5, repeat: Infinity, ease: "easeInOut", delay: delay + 0.07, times: [0, 0.25, 0.52, 0.78, 1] }}
                        className="flex flex-col items-end gap-3 [transform:translateZ(18px)]"
                      >
                        <div className="rounded-full border border-cyan-100/12 bg-white/8 p-2">
                          <Sparkles size={12} className="text-cyan-100" />
                        </div>
                        <Building2 size={16} className="text-white/35" />
                      </motion.div>
                    </div>

                    <motion.div
                      initial={{ x: 40, scale: 0.86 }}
                      animate={{ transform: ["translateX(10px) translateY(8px) scale(0.96) rotateX(0deg)", "translateX(0px) translateY(-4px) scale(1.03) rotateX(3deg)", "translateX(-4px) translateY(0px) scale(0.98) rotateX(0deg)", "translateX(0px) translateY(-2px) scale(1.01) rotateX(2deg)", "translateX(-10px) translateY(-5px) scale(0.97) rotateX(0deg)"] }}
                      transition={{ duration: 11.5, repeat: Infinity, ease: "easeInOut", delay: delay + 0.12, times: [0, 0.32, 0.56, 0.8, 1] }}
                      className="mt-6 [transform:translateZ(30px)]"
                    >
                      <h3 className="max-w-[11rem] text-lg font-bold leading-tight text-white drop-shadow-[0_10px_24px_rgba(15,23,42,0.3)] md:text-xl">
                        {client.name}
                      </h3>
                      <p className="mt-5 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-100/86">
                        {t.partner}
                      </p>
                    </motion.div>

                    <div className="mt-6 flex items-end justify-between gap-3 [transform:translateZ(24px)]">
                      <motion.div
                        initial={{ x: 34, scale: 0.84 }}
                        animate={{ transform: ["translateX(8px) translateY(7px) scale(0.96)", "translateX(0px) translateY(-3px) scale(1.03)", "translateX(-4px) translateY(0px) scale(0.98)", "translateX(0px) translateY(-2px) scale(1.01)", "translateX(-8px) translateY(-4px) scale(0.96)"] }}
                        transition={{ duration: 11.5, repeat: Infinity, ease: "easeInOut", delay: delay + 0.18, times: [0, 0.38, 0.6, 0.84, 1] }}
                      >
                        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/66">
                          {t.sectorLabel}
                        </p>
                        <p className="mt-2 text-sm text-white/92 drop-shadow-[0_8px_18px_rgba(15,23,42,0.22)] md:text-base">
                          {t.sectors[index % clients.length]}
                        </p>
                      </motion.div>

                      <motion.span
                        initial={{ x: 22, scale: 0.76 }}
                        animate={{ transform: ["translateX(6px) translateY(6px) scale(0.94) rotate(0deg)", "translateX(0px) translateY(-3px) scale(1.03) rotate(3deg)", "translateX(-3px) translateY(0px) scale(0.98) rotate(0deg)", "translateX(0px) translateY(-2px) scale(1.01) rotate(-2deg)", "translateX(-6px) translateY(-4px) scale(0.95) rotate(-3deg)"] }}
                        transition={{ duration: 11.5, repeat: Infinity, ease: "easeInOut", delay: delay + 0.24, times: [0, 0.42, 0.64, 0.86, 1] }}
                        className="rounded-full border border-cyan-100/16 bg-white/10 px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-white"
                      >
                        {t.verified}
                      </motion.span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}



