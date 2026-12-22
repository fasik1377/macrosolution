"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";

import DataNetworkBackground from "@/components/DataNetworkBackground";
import { localizePath } from "@/components/i18nPaths";
import { getProductDetails } from "@/components/productDetails";
import { useLang } from "@/components/useLang";

const copy = {
  en: {
    badge: "The PRIMUS product family",
    titleStart: "Business software",
    titleHighlight: "built for Mauritius.",
    intro:
      "HR and payroll, point of sale, and stock management: three focused products that simplify daily operations, strengthen records, and give you clear visibility.",
    demo: "Request a demo",
    video: "Watch the video",
  },
  fr: {
    badge: "La gamme de produits PRIMUS",
    titleStart: "Des logiciels de gestion",
    titleHighlight: "conçus pour Maurice.",
    intro:
      "RH et paie, point de vente, gestion du stock : trois produits ciblés qui simplifient vos opérations quotidiennes, fiabilisent vos données et vous offrent une vision claire de votre activité.",
    demo: "Demander une démo",
    video: "Voir la vidéo",
  },
};

// Card positions for the 3D stack on the right (desktop) — offsets give a fanned, layered look.
const stack = [
  "md:left-0 md:top-6 md:-rotate-[6deg] md:z-10",
  "md:left-[22%] md:top-32 md:rotate-[2deg] md:z-20",
  "md:left-[44%] md:top-[15.5rem] md:rotate-[7deg] md:z-30",
];

export default function ProductsHero() {
  const lang = useLang();
  const t = copy[lang];
  const productDetails = getProductDetails(lang);

  return (
    <section className="relative overflow-hidden pb-16 pt-32 text-white md:pb-24 md:pt-40">
      <DataNetworkBackground variant="dark" className="opacity-60" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(34,211,238,0.2),transparent_30%),radial-gradient(circle_at_82%_30%,rgba(96,165,250,0.28),transparent_32%)]" />

      <div className="container relative z-10 mx-auto grid items-center gap-14 px-6 lg:grid-cols-[1fr_1fr]">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: "easeOut" }}>
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.3em] text-cyan-200">
            {t.badge}
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] md:text-6xl">
            {t.titleStart}{" "}
            <span className="bg-gradient-to-r from-cyan-200 via-white to-sky-300 bg-clip-text text-transparent">{t.titleHighlight}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/78">
            {t.intro}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={localizePath("/contact", lang)}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-[#0000FF] shadow-[0_18px_45px_rgba(0,0,0,0.25)] transition hover:-translate-y-0.5 hover:bg-cyan-100"
            >
              {t.demo} <ArrowRight size={18} />
            </Link>
            <a
              href="#demo"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 font-bold text-white transition hover:bg-white/10"
            >
              <PlayCircle size={18} /> {t.video}
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            {productDetails.map((product) => {
              const Icon = product.icon;
              return (
                <a
                  key={product.id}
                  href={`#${product.id}`}
                  className="group inline-flex items-center gap-2.5 rounded-2xl border border-white/12 bg-white/8 px-4 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/14"
                >
                  <span className={`grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br ${product.accent}`}>
                    <Icon size={15} />
                  </span>
                  {product.shortName}
                </a>
              );
            })}
          </div>
        </motion.div>

        {/* Fanned product cards */}
        <div className="relative grid gap-4 md:block md:h-[30rem] [perspective:1600px]">
          {productDetails.map((product, index) => {
            const Icon = product.icon;
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 + index * 0.15, ease: "easeOut" }}
                className={`md:absolute md:w-[56%] ${stack[index]}`}
              >
                <a
                  href={`#${product.id}`}
                  className="ms-anim group block"
                  style={{ animationName: "ms-float", animationDuration: `${6 + index}s`, animationDelay: `${index * -1.5}s` }}
                >
                  <div className="relative overflow-hidden rounded-[1.6rem] border border-white/18 bg-[#08176a]/90 p-5 shadow-[0_30px_80px_rgba(0,0,0,0.35)] transition duration-300 group-hover:-translate-y-2 group-hover:border-white/40">
                    <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${product.accent}`} />
                    <div className="flex items-center gap-3">
                      <span className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${product.accent} shadow-lg`}>
                        <Icon size={22} />
                      </span>
                      <div>
                        <p className="font-bold leading-tight">{product.shortName}</p>
                        <p className="text-xs text-white/60">{product.tagline}</p>
                      </div>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {product.highlights.slice(0, 3).map((item) => (
                        <span key={item} className="rounded-full border border-white/12 bg-white/8 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-white/80">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
