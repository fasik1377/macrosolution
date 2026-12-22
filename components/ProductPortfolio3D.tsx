"use client";

import { Boxes, BriefcaseBusiness, ShoppingCart } from "lucide-react";
import { useRef } from "react";

import { usePauseWhenOffscreen } from "@/components/usePauseWhenOffscreen";
import { useLang } from "@/components/useLang";

const portfolioItems = [
  {
    id: "primus-hrms",
    title: "Primus HRMS",
    description:
      "Integrated HR, payroll and workforce management that simplifies people operations and statutory compliance in Mauritius.",
    icon: BriefcaseBusiness,
    accent: "from-[#05325d] via-[#22b8ff] to-[#d9fbff]",
    glow: "shadow-[0_30px_110px_rgba(34,184,255,0.34)]",
    chipClass: "border-cyan-100/20 bg-white/10 text-white",
    metrics: ["HR Core", "Payroll", "Attendance"],
  },
  {
    id: "primus-pos",
    title: "Primus POS",
    description:
      "Fast, customizable point-of-sale software for single outlets and multi-store retail, with sales and customer insights.",
    icon: ShoppingCart,
    accent: "from-[#201052] via-[#7b2cff] to-[#e4c6ff]",
    glow: "shadow-[0_30px_110px_rgba(148,90,255,0.36)]",
    chipClass: "border-cyan-100/20 bg-white/10 text-white",
    metrics: ["Checkout", "Sales", "Customers"],
  },
  {
    id: "primus-stock",
    title: "Primus Stock & Inventory",
    description:
      "Real-time stock control covering levels, movements, purchases and valuations across your locations.",
    icon: Boxes,
    accent: "from-[#063b2f] via-[#12a46f] to-[#8fffd2]",
    glow: "shadow-[0_30px_110px_rgba(31,209,142,0.34)]",
    chipClass: "border-cyan-100/20 bg-white/10 text-white",
    metrics: ["Stock", "Purchases", "Valuation"],
  },
];

const copy = {
  en: {
    eyebrow: "Product Portfolio",
    title: "Software Solutions Built for Business Performance",
    intro: "HR and payroll, point of sale, and stock management software from the PRIMUS family, built for businesses in Mauritius.",
    items: Object.fromEntries(
      portfolioItems.map(({ id, description, metrics }) => [id, { description, metrics }]),
    ) as Record<string, { description: string; metrics: string[] }>,
  },
  fr: {
    eyebrow: "Nos produits",
    title: "Des solutions logicielles au service de la performance",
    intro: "Logiciels RH et paie, de point de vente et de gestion des stocks de la gamme PRIMUS, conçus pour les entreprises à Maurice.",
    items: {
      "primus-hrms": {
        description:
          "RH, paie et gestion du personnel réunies pour simplifier la gestion des équipes et la conformité légale à Maurice.",
        metrics: ["RH", "Paie", "Présences"],
      },
      "primus-pos": {
        description:
          "Logiciel de caisse rapide et personnalisable, pour un ou plusieurs magasins, avec suivi des ventes et des clients.",
        metrics: ["Caisse", "Ventes", "Clients"],
      },
      "primus-stock": {
        description:
          "Suivi des stocks en temps réel : niveaux, mouvements, achats et valorisation sur tous vos sites.",
        metrics: ["Stock", "Achats", "Valorisation"],
      },
    } as Record<string, { description: string; metrics: string[] }>,
  },
};

// Four copies so the strip always fills wide screens; the marquee moves by half (two copies) for a seamless loop.
const slidingItems = [...portfolioItems, ...portfolioItems, ...portfolioItems, ...portfolioItems];

/**
 * Product orbs on an endless marquee. Every loop is a CSS animation on transform/opacity
 * (GPU-composited) and the whole strip pauses when scrolled off-screen or hovered.
 */
export default function ProductPortfolio3D() {
  const sectionRef = useRef<HTMLElement>(null);
  usePauseWhenOffscreen(sectionRef);
  const lang = useLang();
  const t = copy[lang];

  return (
    <section ref={sectionRef} className="relative overflow-hidden py-4 text-white">
      <div className="container relative z-10 mx-auto px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.34em] text-cyan-300">{t.eyebrow}</p>
          <h2 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">{t.title}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/74">
            {t.intro}
          </p>
        </div>
      </div>

      <div className="relative mt-6 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <div className="ms-marquee flex w-max gap-8 px-4 pb-14 pt-6">
          {slidingItems.map((item, index) => {
            const Icon = item.icon;
            const delay = `${(index % portfolioItems.length) * -1.4}s`;
            const text = t.items[item.id];

            return (
              <article
                key={`${item.id}-${index}`}
                aria-hidden={index >= portfolioItems.length ? true : undefined}
                className="ms-anim shrink-0"
                style={{ animationName: "ms-float", animationDuration: "6s", animationDelay: delay }}
              >
                <div
                  className={`group relative flex h-[220px] w-[220px] items-center justify-center rounded-full border border-white/24 transition duration-500 hover:-translate-y-2 hover:scale-105 md:h-[240px] md:w-[240px] ${item.glow}`}
                >
                  <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${item.accent}`} />
                  <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_28%,rgba(255,255,255,0.82),rgba(255,255,255,0.26)_16%,rgba(255,255,255,0.07)_30%,transparent_42%)] opacity-90" />
                  <div className="absolute inset-[6px] rounded-full shadow-[inset_-22px_-28px_48px_rgba(1,8,20,0.3),inset_18px_18px_28px_rgba(255,255,255,0.14)]" />
                  <div className="absolute inset-[16px] rounded-full border border-white/18" />
                  <div
                    className="ms-anim absolute inset-[28px] rounded-full border border-dashed border-cyan-100/25"
                    style={{ animationName: "ms-spin", animationDuration: "14s", animationTimingFunction: "linear" }}
                  />
                  <div className="absolute inset-0 overflow-hidden rounded-full">
                    <span
                      className="ms-anim absolute inset-y-0 left-0 w-1/3 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.35),transparent)]"
                      style={{ animationName: "ms-shine", animationDuration: "4.5s", animationDelay: delay }}
                    />
                  </div>

                  <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-cyan-100/28 bg-white/12 text-white shadow-[0_0_18px_rgba(125,211,252,0.28)]">
                      <Icon size={20} />
                    </div>
                    <h3 className="mt-3 text-lg font-extrabold text-white drop-shadow-[0_10px_24px_rgba(15,23,42,0.36)] md:text-xl">{item.title}</h3>
                    <p className="mt-2 line-clamp-3 text-xs leading-5 text-white/94">{text.description}</p>
                    <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
                      {text.metrics.map((metric) => (
                        <span key={metric} className={`rounded-full border px-2 py-1 text-[9px] font-bold uppercase tracking-[0.18em] ${item.chipClass}`}>
                          {metric}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
