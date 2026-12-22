"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, CheckCircle2, GraduationCap, Headset, MapPin, Search, Settings2, SlidersHorizontal, Wallet } from "lucide-react";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ProductsHero from "@/components/ProductsHero";
import ProductVideoShowcase from "@/components/ProductVideoShowcase";
import TechPageBackground from "@/components/TechPageBackground";
import { ProductMock } from "@/components/ProductMockups";
import { localizePath } from "@/components/i18nPaths";
import { getProductDetails } from "@/components/productDetails";
import { useLang } from "@/components/useLang";

// Based on the company profile: Mauritian compliance, customization, affordability, and support.
const reasonIcons = [MapPin, SlidersHorizontal, Wallet, Headset];
const stepIcons = [Search, Settings2, GraduationCap, BadgeCheck];

const copy = {
  en: {
    productLabel: "Product",
    enquire: (name: string) => `Enquire about ${name}`,
    whyEyebrow: "Why PRIMUS",
    whyTitle: "Software that fits the way you work.",
    reasons: [
      { title: "Built for Mauritius", text: "Local statutory requirements such as PAYE, CSG, NSF and PRGF are built in." },
      { title: "Customizable", text: "Configured around your workflows, users, and the way your business operates." },
      { title: "Affordable", text: "User-friendly applications at prices that fit real business budgets." },
      { title: "Local support", text: "A team in Mauritius for implementation, training, and ongoing help." },
    ],
    stepsEyebrow: "Implementation",
    stepsTitle: "From first conversation to go-live, and beyond.",
    stepLabel: "Step",
    steps: [
      { title: "Discovery", text: "We learn how your business works and what you need from the product." },
      { title: "Setup & configuration", text: "We install and configure the product around your processes and data." },
      { title: "Training", text: "Your team learns the system with hands-on guidance." },
      { title: "Ongoing support", text: "We stay with you after go-live with updates and assistance." },
    ],
    ctaTitle: "See PRIMUS working for your business.",
    ctaText: "Tell us about your team and your goals, and we will arrange a demo of the product that fits you best.",
    demo: "Request a demo",
    call: "Call +230 57680 610",
  },
  fr: {
    productLabel: "Produit",
    enquire: (name: string) => `En savoir plus sur ${name}`,
    whyEyebrow: "Pourquoi PRIMUS",
    whyTitle: "Des logiciels adaptés à votre façon de travailler.",
    reasons: [
      { title: "Conçu pour Maurice", text: "Les obligations légales locales comme la PAYE, la CSG, le NSF et le PRGF sont intégrées." },
      { title: "Personnalisable", text: "Configuré selon vos processus, vos utilisateurs et le fonctionnement de votre entreprise." },
      { title: "Abordable", text: "Des applications conviviales à des prix adaptés aux budgets réels des entreprises." },
      { title: "Support local", text: "Une équipe à Maurice pour la mise en place, la formation et l'assistance au quotidien." },
    ],
    stepsEyebrow: "Mise en place",
    stepsTitle: "Du premier échange à la mise en service, et au-delà.",
    stepLabel: "Étape",
    steps: [
      { title: "Analyse des besoins", text: "Nous étudions le fonctionnement de votre entreprise et ce que vous attendez du produit." },
      { title: "Installation et paramétrage", text: "Nous installons et configurons le produit selon vos processus et vos données." },
      { title: "Formation", text: "Votre équipe prend en main le système avec un accompagnement pratique." },
      { title: "Accompagnement continu", text: "Nous restons à vos côtés après la mise en service, avec mises à jour et assistance." },
    ],
    ctaTitle: "Voyez PRIMUS à l'œuvre dans votre entreprise.",
    ctaText: "Parlez-nous de votre équipe et de vos objectifs : nous organiserons une démonstration du produit le mieux adapté à vos besoins.",
    demo: "Demander une démo",
    call: "Appeler le +230 57680 610",
  },
};

export default function ProductsPage() {
  const lang = useLang();
  const t = copy[lang];
  const productDetails = getProductDetails(lang);
  const reasons = t.reasons.map((reason, index) => ({ ...reason, icon: reasonIcons[index] }));
  const steps = t.steps.map((step, index) => ({ ...step, icon: stepIcons[index] }));

  return (
    <main className="relative isolate overflow-x-clip bg-[#0000FF] text-white">
      <TechPageBackground />
      <Navbar />
      <ProductsHero />

      {/* Product showcase */}
      <section className="relative py-10 md:py-16">
        <div className="container relative z-10 mx-auto space-y-20 px-6 md:space-y-28">
          {productDetails.map((product, index) => {
            const Icon = product.icon;
            const reversed = index % 2 === 1;

            return (
              <article key={product.id} id={product.id} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <motion.div
                  initial={{ opacity: 0, x: reversed ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className={reversed ? "lg:order-2" : ""}
                >
                  <div className="flex items-center gap-4">
                    <span className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${product.accent} shadow-[0_18px_45px_rgba(0,0,0,0.3)]`}>
                      <Icon size={28} />
                    </span>
                    <span className="text-sm font-bold uppercase tracking-[0.3em] text-cyan-200">{t.productLabel} 0{index + 1}</span>
                  </div>
                  <h2 className="mt-6 text-3xl font-extrabold md:text-5xl">{product.name}</h2>
                  <p className="mt-3 text-xl font-semibold text-white/90">{product.tagline}</p>
                  <p className="mt-5 text-lg leading-8 text-white/72">{product.description}</p>

                  <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 leading-6 text-white/85">
                        <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-cyan-300" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap gap-4">
                    <Link
                      href={localizePath("/contact", lang)}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-[#0000FF] transition hover:-translate-y-0.5 hover:bg-cyan-100"
                    >
                      {t.enquire(product.shortName)} <ArrowRight size={18} />
                    </Link>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 50, rotateX: 12 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className={`relative [perspective:1600px] ${reversed ? "lg:order-1" : ""}`}
                >
                  <div className={`absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-br ${product.accent} opacity-25 blur-3xl`} />
                  <div className="ms-anim" style={{ animationName: "ms-float", animationDuration: "7s", animationDelay: `${index * -2}s` }}>
                    <ProductMock kind={product.mock} lang={lang} />
                  </div>
                </motion.div>
              </article>
            );
          })}
        </div>
      </section>

      <div id="demo" className="scroll-mt-24">
        <ProductVideoShowcase />
      </div>

      {/* Why PRIMUS */}
      <section className="relative py-12 md:py-16">
        <div className="container relative z-10 mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="font-semibold uppercase tracking-[0.28em] text-cyan-300">{t.whyEyebrow}</p>
            <h2 className="mt-5 text-3xl font-bold md:text-5xl">{t.whyTitle}</h2>
          </motion.div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group relative overflow-hidden rounded-[1.8rem] border border-white/12 bg-white/8 p-6 transition duration-300 hover:-translate-y-2 hover:border-white/25 hover:bg-white/12"
                >
                  <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent" />
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-blue to-button-blue shadow-lg transition duration-300 group-hover:scale-110">
                    <Icon size={24} />
                  </span>
                  <h3 className="mt-5 text-xl font-bold">{reason.title}</h3>
                  <p className="mt-3 leading-7 text-white/70">{reason.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Delivery steps */}
      <section className="relative py-12 md:py-16">
        <div className="container relative z-10 mx-auto px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-semibold uppercase tracking-[0.28em] text-cyan-300">{t.stepsEyebrow}</p>
            <h2 className="mt-5 text-3xl font-bold md:text-5xl">{t.stepsTitle}</h2>
          </div>

          <ol className="relative mt-14 grid gap-8 md:grid-cols-4 md:gap-6">
            <div aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-px bg-gradient-to-r from-cyan-300/0 via-cyan-300/60 to-cyan-300/0 md:block" />
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.li
                  key={step.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="relative text-center"
                >
                  <span className="relative mx-auto grid h-14 w-14 place-items-center rounded-full border border-cyan-300/40 bg-[#06174d] text-cyan-200 shadow-[0_0_30px_rgba(34,211,238,0.25)]">
                    <Icon size={24} />
                  </span>
                  <p className="mt-4 text-xs font-bold uppercase tracking-[0.3em] text-cyan-300">{t.stepLabel} 0{index + 1}</p>
                  <h3 className="mt-2 text-xl font-bold">{step.title}</h3>
                  <p className="mx-auto mt-2 max-w-xs leading-7 text-white/70">{step.text}</p>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="relative pb-20 pt-8">
        <div className="container relative z-10 mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.2rem] border border-white/15 bg-gradient-to-br from-[#0b5ed7] via-[#0018a8] to-[#06174d] p-10 text-center shadow-[0_40px_120px_rgba(0,0,0,0.35)] md:p-14"
          >
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-300/20 blur-3xl" />
            <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
            <h2 className="relative text-3xl font-extrabold md:text-5xl">{t.ctaTitle}</h2>
            <p className="relative mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/80">
              {t.ctaText}
            </p>
            <div className="relative mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href={localizePath("/contact", lang)}
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-bold text-[#0000FF] transition hover:-translate-y-0.5 hover:bg-cyan-100"
              >
                {t.demo} <ArrowRight size={18} />
              </Link>
              <a href="tel:+23057680610" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 font-bold transition hover:bg-white/10">
                {t.call}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
