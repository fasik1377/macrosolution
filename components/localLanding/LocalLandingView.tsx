"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Boxes,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Cloud,
  Code2,
  Database,
  Globe2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Users,
} from "lucide-react";

import ContactForm from "@/components/ContactForm";
import DataNetworkBackground from "@/components/DataNetworkBackground";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import TechPageBackground from "@/components/TechPageBackground";
import { getCompanyProfile } from "@/components/companyProfile";
import { localizePath } from "@/components/i18nPaths";
import { localLandingPages, type LocalLandingKey } from "@/components/localLanding";
import type { LocalLink } from "@/components/localLanding/types";
import { fadeUp, stagger } from "@/components/motion";
import { useLang } from "@/components/useLang";

const glassCard = "rounded-[2rem] border border-white/12 bg-white/8 shadow-[0_26px_80px_rgba(0,0,0,0.22)] backdrop-blur-xl";
const serviceIcons = [Code2, Globe2, Smartphone, Database, Cloud, ShieldCheck];
const primusIcons = [Users, ShoppingCart, Boxes];

const labels = {
  en: { breadcrumb: "Breadcrumb", office: "Our office", phone: "Phone", email: "Email", map: "View on Google Maps" },
  fr: { breadcrumb: "Fil d'Ariane", office: "Notre bureau", phone: "Téléphone", email: "E-mail", map: "Voir sur Google Maps" },
};

function SectionIntro({ kicker, title, text }: { kicker: string; title: string; text?: string }) {
  return (
    <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="mx-auto max-w-3xl text-center">
      <p className="font-semibold uppercase tracking-[0.28em] text-cyan-300">{kicker}</p>
      <h2 className="mt-5 text-3xl font-bold leading-tight md:text-5xl">{title}</h2>
      {text && <p className="mt-5 text-lg leading-8 text-white/75">{text}</p>}
    </motion.div>
  );
}

// Internal paths go through localizePath (French pages link to French pages); "#contact" stays on the page.
function TileLink({ link, href }: { link: LocalLink; href: string }) {
  return (
    <Link href={href} className="group mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-200 transition hover:text-white">
      {link.label} <ArrowRight size={15} className="transition group-hover:translate-x-1" />
    </Link>
  );
}

export default function LocalLandingView({ pageKey }: { pageKey: LocalLandingKey }) {
  const lang = useLang();
  const page = localLandingPages[pageKey];
  const t = page[lang];
  const l = labels[lang];
  const { company } = getCompanyProfile(lang);
  const href = (path: string) => (path.startsWith("#") ? path : localizePath(path, lang));

  return (
    <main className="relative isolate overflow-x-clip bg-[#0000FF] text-white">
      <TechPageBackground />
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden pb-12 pt-32 md:pb-16 md:pt-40 [perspective:2200px]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(77,159,255,0.18),transparent_30%),radial-gradient(circle_at_85%_75%,rgba(11,94,215,0.2),transparent_30%)]" />
        <div className="container relative z-10 mx-auto px-6">
          <motion.nav
            aria-label={l.breadcrumb}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <ol className="flex flex-wrap items-center gap-2 text-sm text-white/70">
              <li>
                <Link href={href("/")} className="transition hover:text-white">
                  {t.breadcrumb.home}
                </Link>
              </li>
              <li aria-hidden="true" className="text-white/40">
                <ChevronRight size={14} />
              </li>
              <li>
                <Link href={href("/services")} className="transition hover:text-white">
                  {t.breadcrumb.services}
                </Link>
              </li>
              <li aria-hidden="true" className="text-white/40">
                <ChevronRight size={14} />
              </li>
              <li aria-current="page" className="font-semibold text-white">
                {t.breadcrumb.current}
              </li>
            </ol>
          </motion.nav>

          <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <motion.div initial="hidden" animate="show" variants={stagger}>
              <motion.p
                variants={fadeUp}
                className="inline-flex rounded-full border border-white/15 bg-white/8 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-cyan-200"
              >
                {t.hero.kicker}
              </motion.p>
              <motion.h1 variants={fadeUp} className="mt-6 text-4xl font-bold leading-tight md:text-6xl">
                {t.hero.title}
              </motion.h1>
              <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-lg leading-8 text-white/80">
                {t.hero.text}
              </motion.p>
              <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-[#0000FF] shadow-[0_18px_45px_rgba(0,0,0,0.25)] transition hover:-translate-y-0.5 hover:bg-cyan-100"
                >
                  {t.hero.primary} <ArrowRight size={18} />
                </a>
                <a
                  href="tel:+23057680610"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
                >
                  <Phone size={18} /> {t.hero.call}
                </a>
              </motion.div>
              <motion.p variants={fadeUp} className="mt-8 text-sm font-semibold text-white/70">
                {t.hero.note}
              </motion.p>
            </motion.div>

            {/* Office card with orbiting rings */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88, rotateY: -18 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="relative mx-auto w-full max-w-md"
            >
              <div className="relative mx-auto flex h-64 w-64 items-center justify-center md:h-72 md:w-72">
                <motion.div
                  aria-hidden="true"
                  animate={{ transform: ["rotate(360deg)"] }}
                  transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border border-dashed border-white/25"
                />
                <motion.div
                  aria-hidden="true"
                  animate={{ transform: ["rotate(-360deg)"] }}
                  transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-8 rounded-full border border-cyan-300/30 shadow-[0_0_80px_rgba(77,159,255,0.35)]"
                />
                <motion.div
                  aria-hidden="true"
                  animate={{ transform: ["translateY(0px)", "translateY(-10px)", "translateY(0px)"] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="relative flex h-28 w-28 items-center justify-center rounded-[2rem] bg-gradient-to-br from-brand-blue to-button-blue shadow-[0_30px_80px_rgba(11,94,215,0.45)] md:h-32 md:w-32"
                >
                  <MapPin size={52} />
                </motion.div>
              </div>
              <div className={`${glassCard} -mt-6 p-6 text-center`}>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-200">{l.office}</p>
                <a
                  href={company.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 block font-semibold leading-7 text-white transition hover:text-cyan-200"
                >
                  {company.address}
                </a>
                <a href="tel:+23057680610" className="mt-2 inline-flex items-center gap-2 text-sm text-white/80 transition hover:text-white">
                  <Phone size={15} className="text-cyan-300" /> +230 57680 610
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="relative py-12 md:py-16">
        <div className="container relative z-10 mx-auto grid items-start gap-10 px-6 lg:grid-cols-[1.5fr_1fr]">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-3xl font-bold leading-tight md:text-4xl">{t.intro.title}</h2>
            {t.intro.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-5 text-lg leading-8 text-white/78">
                {paragraph}
              </p>
            ))}
          </motion.div>
          <motion.aside
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className={`${glassCard} p-8`}
          >
            <h3 className="text-2xl font-bold">{t.intro.aside.title}</h3>
            <ul className="mt-6 space-y-4">
              {t.intro.aside.items.map((item) => (
                <li key={item} className="flex items-start gap-3 leading-7 text-white/85">
                  <CheckCircle2 size={22} className="mt-0.5 shrink-0 text-cyan-300" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 leading-7 text-white/72">{t.intro.aside.text}</p>
            <TileLink link={t.intro.aside.link} href={href(t.intro.aside.link.href)} />
          </motion.aside>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="relative scroll-mt-28 overflow-hidden py-12 md:py-16 [perspective:2200px]">
        <DataNetworkBackground variant="light" className="opacity-80" />
        <div className="container relative z-10 mx-auto px-6">
          <SectionIntro kicker={t.services.kicker} title={t.services.title} text={t.services.intro} />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {t.services.tiles.map((tile, index) => {
              const Icon = serviceIcons[index % serviceIcons.length];
              return (
                <motion.article
                  key={tile.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
                  whileHover={{ y: -10, rotateX: 5, rotateY: index % 2 === 0 ? 6 : -6 }}
                  className={`${glassCard} relative flex flex-col overflow-hidden p-7 [transform-style:preserve-3d]`}
                >
                  <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-hover-blue/70 to-transparent" />
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-hover-blue/20 text-cyan-200">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-5 text-xl font-bold">{tile.title}</h3>
                  <p className="mt-3 flex-1 leading-7 text-white/72">{tile.text}</p>
                  {tile.link && <TileLink link={tile.link} href={href(tile.link.href)} />}
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRIMUS */}
      <section id="primus" className="relative scroll-mt-28 py-12 md:py-16">
        <div className="container relative z-10 mx-auto px-6">
          <SectionIntro kicker={t.primus.kicker} title={t.primus.title} text={t.primus.text} />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {t.primus.tiles.map((tile, index) => {
              const Icon = primusIcons[index % primusIcons.length];
              return (
                <motion.article
                  key={tile.title}
                  initial={{ opacity: 0, y: 30, rotateX: 10 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="relative flex flex-col overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br from-[#0b1f3a]/80 to-[#164b91]/60 p-7 shadow-[0_30px_90px_rgba(0,0,0,0.25)] backdrop-blur-xl"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-blue to-button-blue shadow-[0_14px_30px_rgba(11,94,215,0.45)]">
                    <Icon size={24} />
                  </div>
                  <h3 className="mt-5 text-xl font-bold">{tile.title}</h3>
                  <p className="mt-3 flex-1 leading-7 text-white/75">{tile.text}</p>
                  {tile.link && <TileLink link={tile.link} href={href(tile.link.href)} />}
                </motion.article>
              );
            })}
          </div>
          <div className="mt-10 text-center">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 font-semibold text-[#0000FF] shadow-[0_18px_45px_rgba(0,0,0,0.25)] transition hover:-translate-y-0.5 hover:bg-cyan-100"
            >
              {t.primus.cta} <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="relative scroll-mt-28 overflow-hidden py-12 md:py-16">
        <DataNetworkBackground variant="dark" className="opacity-70" />
        <div className="container relative z-10 mx-auto px-6">
          <SectionIntro kicker={t.industries.kicker} title={t.industries.title} text={t.industries.intro} />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {t.industries.tiles.map((tile, index) => (
              <motion.div
                key={tile.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
                whileHover={{ y: -6 }}
                className="rounded-2xl border border-white/12 bg-white/8 p-6 backdrop-blur-xl"
              >
                <h3 className="text-lg font-bold">{tile.title}</h3>
                <p className="mt-2 leading-7 text-white/72">{tile.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration / data planning */}
      <section className="relative py-12 md:py-16">
        <div className="container relative z-10 mx-auto grid items-start gap-10 px-6 lg:grid-cols-[1.5fr_1fr]">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-3xl font-bold leading-tight md:text-4xl">{t.planning.title}</h2>
            {t.planning.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-5 text-lg leading-8 text-white/78">
                {paragraph}
              </p>
            ))}
          </motion.div>
          <motion.aside
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className={`${glassCard} p-8`}
          >
            <h3 className="text-2xl font-bold">{t.planning.aside.title}</h3>
            <ul className="mt-6 space-y-4">
              {t.planning.aside.items.map((item) => (
                <li key={item} className="flex items-start gap-3 leading-7 text-white/85">
                  <ShieldCheck size={22} className="mt-0.5 shrink-0 text-cyan-300" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.aside>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="relative scroll-mt-28 overflow-hidden py-12 md:py-16 [perspective:1800px]">
        <DataNetworkBackground variant="light" className="opacity-80" />
        <div className="container relative z-10 mx-auto px-6">
          <SectionIntro kicker={t.process.kicker} title={t.process.title} text={t.process.intro} />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {t.process.steps.map((step, index) => (
              <motion.article
                key={step.title}
                initial={{ opacity: 0, y: 30, rotateX: 12 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                whileHover={{ y: -10, rotateY: index % 2 === 0 ? -6 : 6 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className={`${glassCard} p-7`}
              >
                <span className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200">
                  {t.process.stepLabel} 0{index + 1}
                </span>
                <h3 className="mt-4 text-xl font-bold">{step.title}</h3>
                <p className="mt-3 leading-7 text-white/72">{step.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Macro Solution */}
      <section className="relative py-12 md:py-16">
        <div className="container relative z-10 mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="grid gap-10 rounded-[2rem] border border-white/15 bg-gradient-to-br from-[#0b1f3a]/80 to-[#164b91]/60 p-8 shadow-[0_30px_90px_rgba(0,0,0,0.25)] backdrop-blur-xl md:p-12 lg:grid-cols-2"
          >
            <div>
              <h2 className="text-3xl font-bold leading-tight md:text-4xl">{t.why.title}</h2>
              {t.why.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-5 leading-8 text-white/78">
                  {paragraph}
                </p>
              ))}
              <p className="mt-5 leading-8 text-white/78">
                {t.why.closing.before}
                <Link href={href("/about")} className="font-semibold text-cyan-200 underline-offset-4 hover:underline">
                  {t.why.closing.aboutLabel}
                </Link>
                {t.why.closing.middle}
                <Link href={href("/services")} className="font-semibold text-cyan-200 underline-offset-4 hover:underline">
                  {t.why.closing.servicesLabel}
                </Link>
                {t.why.closing.after}
              </p>
            </div>
            <ul className="space-y-4 self-center">
              {t.why.points.map((point) => (
                <li key={point} className="flex items-start gap-3 leading-7 text-white/85">
                  <CheckCircle2 size={22} className="mt-0.5 shrink-0 text-cyan-300" />
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* FAQ: native <details> keeps every answer in the HTML for search engines */}
      <section id="faq" className="relative scroll-mt-28 py-12 md:py-16">
        <div className="container relative z-10 mx-auto px-6">
          <SectionIntro kicker={t.faq.kicker} title={t.faq.title} />
          <div className="mx-auto mt-10 max-w-3xl space-y-3">
            {t.faq.items.map((faq, index) => (
              <motion.details
                key={faq.question}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: Math.min(index, 4) * 0.05 }}
                className="group rounded-2xl border border-white/12 bg-white/8 backdrop-blur-xl open:bg-white/12"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold md:p-6 [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <ChevronDown size={20} className="shrink-0 text-cyan-200 transition-transform duration-300 group-open:rotate-180" />
                </summary>
                <p className="px-5 pb-5 leading-7 text-white/75 md:px-6 md:pb-6">{faq.answer}</p>
              </motion.details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative scroll-mt-28 overflow-hidden py-12 md:py-16 [perspective:1800px]">
        <DataNetworkBackground variant="light" className="opacity-85" />
        <div className="container relative z-10 mx-auto px-6">
          <SectionIntro kicker={t.contact.kicker} title={t.contact.title} text={t.contact.text} />
          <div className="mt-10 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className={`${glassCard} h-fit p-8`}
            >
              <h3 className="text-2xl font-bold">{t.contact.officeTitle}</h3>
              <address className="mt-6 space-y-4 not-italic">
                <a
                  href={company.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${company.address} (${l.map})`}
                  className="flex items-start gap-3 text-white/85 transition hover:text-cyan-200"
                >
                  <MapPin size={20} className="mt-0.5 shrink-0 text-cyan-300" /> {company.address}
                </a>
                <a href="tel:+23057680610" className="flex items-center gap-3 font-semibold text-white transition hover:text-cyan-200">
                  <Phone size={20} className="shrink-0 text-cyan-300" /> +230 57680 610
                </a>
                <a href="tel:+23057632872" className="flex items-center gap-3 font-semibold text-white transition hover:text-cyan-200">
                  <Phone size={20} className="shrink-0 text-cyan-300" /> +230 5763 2872
                </a>
                <a href={`mailto:${company.email}`} className="flex items-center gap-3 font-semibold text-white transition hover:text-cyan-200">
                  <Mail size={20} className="shrink-0 text-cyan-300" /> {company.email}
                </a>
              </address>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#enquiry"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-[#0000FF] transition hover:-translate-y-0.5 hover:bg-cyan-100"
                >
                  {t.contact.primary} <ArrowRight size={18} />
                </a>
                <a
                  href={`mailto:${company.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
                >
                  <Mail size={18} /> {t.contact.email}
                </a>
              </div>
            </motion.div>

            <div id="enquiry" className="scroll-mt-28">
              <ContactForm source={t.contact.formSource} />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
