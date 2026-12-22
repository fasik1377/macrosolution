"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles, Target } from "lucide-react";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import DataNetworkBackground from "@/components/DataNetworkBackground";
import TechPageBackground from "@/components/TechPageBackground";
import { getCompanyProfile } from "@/components/companyProfile";
import { localizePath } from "@/components/i18nPaths";
import { fadeUp } from "@/components/motion";
import { getService } from "@/components/serviceDetails";
import { useLang } from "@/components/useLang";

const copy = {
  en: {
    allServices: "All services",
    eyebrow: "Our services",
    request: "Request this service",
    exploreFeatures: "Explore features",
    overview: "Overview",
    included: "What's included",
    keyFeatures: "Key features",
    benefits: "Benefits for your business",
    idealFor: "Ideal for",
    interested: (title: string) => `Interested in ${title}?`,
    ctaText: "Tell us about your business and goals. Our team will get back to you with a solution tailored to your needs and budget.",
    contact: "Contact us",
    otherServices: "Explore other services",
  },
  fr: {
    allServices: "Tous les services",
    eyebrow: "Nos services",
    request: "Demander ce service",
    exploreFeatures: "Voir les fonctionnalités",
    overview: "Présentation",
    included: "Ce qui est inclus",
    keyFeatures: "Fonctionnalités clés",
    benefits: "Les avantages pour votre entreprise",
    idealFor: "Idéal pour",
    // Avoids gendered agreement with the service name.
    interested: () => "Ce service vous intéresse ?",
    ctaText: "Parlez-nous de votre entreprise et de vos objectifs. Notre équipe vous proposera une solution adaptée à vos besoins et à votre budget.",
    contact: "Nous contacter",
    otherServices: "Découvrir nos autres services",
  },
};

export default function ServiceDetailView({ slug }: { slug: string }) {
  const lang = useLang();
  const t = copy[lang];
  const service = getService(slug, lang);
  if (!service) return null;

  const Icon = service.icon;
  const otherServices = getCompanyProfile(lang).services.filter((item) => item.slug !== slug);

  return (
    <main className="relative isolate overflow-x-clip bg-[#0000FF] text-white">
      <TechPageBackground />
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden pb-12 pt-32 md:pb-16 md:pt-40 [perspective:2200px]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(77,159,255,0.18),transparent_30%),radial-gradient(circle_at_85%_75%,rgba(11,94,215,0.2),transparent_30%)]" />
        <div className="container relative z-10 mx-auto px-6">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <Link
              href={localizePath("/services", lang)}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-sm font-semibold text-white/85 backdrop-blur transition hover:bg-white/15 hover:text-white"
            >
              <ArrowLeft size={16} /> {t.allServices}
            </Link>
          </motion.div>

          <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <motion.div initial="hidden" animate="show" variants={fadeUp}>
              <p className="font-semibold uppercase tracking-[0.28em] text-cyan-300">{t.eyebrow}</p>
              <h1 className="mt-5 text-4xl font-bold leading-tight md:text-6xl">{service.title}</h1>
              <p className="mt-6 max-w-2xl text-xl leading-8 text-white/80">{service.headline}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href={localizePath("/contact", lang)}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-[#0000FF] shadow-[0_18px_45px_rgba(0,0,0,0.25)] transition hover:-translate-y-0.5 hover:bg-cyan-100"
                >
                  {t.request} <ArrowRight size={18} />
                </Link>
                <a
                  href="#features"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
                >
                  {t.exploreFeatures}
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.85, rotateY: -20 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="relative mx-auto flex h-64 w-64 items-center justify-center md:h-80 md:w-80"
            >
              <motion.div
                aria-hidden="true"
                animate={{ transform: ["rotate(360deg)"] }}
                transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-dashed border-white/25"
              />
              <motion.div
                aria-hidden="true"
                animate={{ transform: ["rotate(-360deg)"] }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute inset-8 rounded-full border border-cyan-300/30 shadow-[0_0_80px_rgba(77,159,255,0.35)]"
              />
              <motion.div
                animate={{ y: [0, -10, 0], rotateY: [0, 15, 0, -15, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative flex h-32 w-32 items-center justify-center rounded-[2rem] bg-gradient-to-br from-brand-blue to-button-blue shadow-[0_30px_80px_rgba(11,94,215,0.45)] md:h-40 md:w-40"
              >
                <Icon size={64} />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="relative py-10 md:py-14">
        <div className="container relative z-10 mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mx-auto max-w-4xl rounded-[2rem] border border-white/12 bg-white/8 p-8 shadow-[0_26px_80px_rgba(0,0,0,0.24)] backdrop-blur-xl md:p-12"
          >
            <h2 className="text-3xl font-bold md:text-4xl">{t.overview}</h2>
            {service.overview.map((paragraph) => (
              <p key={paragraph} className="mt-5 text-lg leading-8 text-white/78">
                {paragraph}
              </p>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative scroll-mt-28 overflow-hidden py-10 md:py-14 [perspective:2200px]">
        <DataNetworkBackground variant="light" className="opacity-80" />
        <div className="container relative z-10 mx-auto px-6">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="mx-auto max-w-3xl text-center">
            <p className="font-semibold uppercase tracking-[0.28em] text-cyan-300">{t.included}</p>
            <h2 className="mt-5 text-3xl font-bold md:text-5xl">{t.keyFeatures}</h2>
          </motion.div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {service.features.map((feature, index) => (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
                whileHover={{ y: -10, rotateX: 5, rotateY: index % 2 === 0 ? 6 : -6 }}
                className="relative overflow-hidden rounded-[2rem] border border-white/12 bg-white/8 p-7 shadow-[0_26px_80px_rgba(0,0,0,0.22)] backdrop-blur-xl [transform-style:preserve-3d]"
              >
                <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-hover-blue/70 to-transparent" />
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-hover-blue/20 text-cyan-200">
                  <Sparkles size={22} />
                </div>
                <h3 className="mt-5 text-xl font-bold">{feature.title}</h3>
                <p className="mt-3 leading-7 text-white/72">{feature.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits + ideal for */}
      <section className="relative py-10 md:py-14">
        <div className="container relative z-10 mx-auto grid gap-6 px-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-[2rem] border border-white/12 bg-white/8 p-8 backdrop-blur-xl"
          >
            <h2 className="text-2xl font-bold md:text-3xl">{t.benefits}</h2>
            <ul className="mt-6 space-y-4">
              {service.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 leading-7 text-white/85">
                  <CheckCircle2 size={22} className="mt-0.5 shrink-0 text-cyan-300" />
                  {benefit}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-[2rem] border border-white/12 bg-white/8 p-8 backdrop-blur-xl"
          >
            <h2 className="text-2xl font-bold md:text-3xl">{t.idealFor}</h2>
            <ul className="mt-6 space-y-4">
              {service.idealFor.map((item) => (
                <li key={item} className="flex items-start gap-3 leading-7 text-white/85">
                  <Target size={22} className="mt-0.5 shrink-0 text-cyan-300" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-10 md:py-14">
        <div className="container relative z-10 mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mx-auto max-w-4xl rounded-[2rem] border border-white/15 bg-gradient-to-br from-white/15 to-white/5 p-10 text-center shadow-[0_30px_90px_rgba(0,0,0,0.25)] backdrop-blur-xl"
          >
            <h2 className="text-3xl font-bold md:text-4xl">{t.interested(service.title)}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-white/78">
              {t.ctaText}
            </p>
            <Link
              href={localizePath("/contact", lang)}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 font-semibold text-[#0000FF] transition hover:-translate-y-0.5 hover:bg-cyan-100"
            >
              {t.contact} <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Other services */}
      <section className="relative pb-16 pt-6">
        <div className="container relative z-10 mx-auto px-6">
          <h2 className="text-center text-2xl font-bold md:text-3xl">{t.otherServices}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {otherServices.map((item) => {
              const OtherIcon = item.icon;
              return (
                <Link
                  key={item.slug}
                  href={localizePath(`/services/${item.slug}`, lang)}
                  className="group flex items-center gap-3 rounded-2xl border border-white/12 bg-white/8 p-4 backdrop-blur transition hover:-translate-y-1 hover:bg-white/15"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-blue to-button-blue">
                    <OtherIcon size={20} />
                  </span>
                  <span className="font-semibold">{item.title}</span>
                  <ArrowRight size={16} className="ml-auto shrink-0 opacity-60 transition group-hover:translate-x-1 group-hover:opacity-100" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
