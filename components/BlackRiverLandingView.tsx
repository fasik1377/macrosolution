"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ChevronDown, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";

import ContactForm from "@/components/ContactForm";
import DataNetworkBackground from "@/components/DataNetworkBackground";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import TechPageBackground from "@/components/TechPageBackground";
import { company } from "@/components/companyProfile";
import { fadeUp, stagger } from "@/components/motion";
import {
  blackRiverFaqs,
  heroPoints,
  landingIndustries,
  landingServices,
  partnerChecklist,
  processSteps,
  softwareBenefits,
  trustItems,
} from "@/components/blackRiverLanding";

const glassCard = "rounded-[2rem] border border-white/12 bg-white/8 shadow-[0_26px_80px_rgba(0,0,0,0.22)] backdrop-blur-xl";

const dashboardTiles = [
  { label: "Business operations", value: "01", width: "72%" },
  { label: "Connected systems", value: "02", width: "84%" },
  { label: "Workflow visibility", value: "03", width: "63%" },
  { label: "Data management", value: "04", width: "92%" },
];

function SectionIntro({ kicker, title, text }: { kicker: string; title: string; text?: string }) {
  return (
    <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="mx-auto max-w-3xl text-center">
      <p className="font-semibold uppercase tracking-[0.28em] text-cyan-300">{kicker}</p>
      <h2 className="mt-5 text-3xl font-bold leading-tight md:text-5xl">{title}</h2>
      {text && <p className="mt-5 text-lg leading-8 text-white/75">{text}</p>}
    </motion.div>
  );
}

export default function BlackRiverLandingView() {
  return (
    <main className="relative isolate overflow-x-clip bg-[#0000FF] text-white">
      <TechPageBackground />
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden pb-12 pt-32 md:pb-16 md:pt-40 [perspective:2200px]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(77,159,255,0.18),transparent_30%),radial-gradient(circle_at_85%_75%,rgba(11,94,215,0.2),transparent_30%)]" />
        <div className="container relative z-10 mx-auto grid items-center gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div initial="hidden" animate="show" variants={stagger}>
            <motion.p
              variants={fadeUp}
              className="inline-flex rounded-full border border-white/15 bg-white/8 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-cyan-200"
            >
              Custom Software &middot; Mauritius
            </motion.p>
            <motion.h1 variants={fadeUp} className="mt-6 text-4xl font-bold leading-tight md:text-6xl">
              Custom Software Development Company in Black River, Mauritius
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-lg leading-8 text-white/80 md:text-xl">
              Build better business systems with Macro Solution. We help businesses plan and develop custom software, web
              applications, mobile apps, ERP, POS and workflow automation around the way they operate.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-[#0000FF] shadow-[0_18px_45px_rgba(0,0,0,0.25)] transition hover:-translate-y-0.5 hover:bg-cyan-100"
              >
                Discuss your project <ArrowRight size={18} />
              </a>
              <a
                href="tel:+23057680610"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                <Phone size={18} /> Call +230 57680 610
              </a>
            </motion.div>
            <motion.ul variants={fadeUp} className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-white/80">
              {heroPoints.map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-cyan-300" /> {point}
                </li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Illustrative dashboard */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: -18 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            aria-hidden="true"
            className={`${glassCard} relative mx-auto w-full max-w-lg p-4`}
          >
            <div className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#0b1f3a] to-[#164b91] p-6 md:p-7">
              <span className="absolute -right-24 -top-28 h-72 w-72 rounded-full border border-white/15" />
              <span className="absolute -right-12 -top-16 h-52 w-52 rounded-full border border-white/15" />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-200">Connected business technology</p>
              <p className="mt-3 max-w-xs text-2xl font-bold leading-snug">One clear way to manage your operations.</p>
              <div className="relative mt-6 rounded-2xl border border-white/15 bg-white/10 p-4">
                <div className="mb-3 flex justify-between text-[11px] font-semibold text-cyan-100/80">
                  <span>BUSINESS OVERVIEW</span>
                  <span>DASHBOARD</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {dashboardTiles.map((tile, index) => (
                    <div key={tile.label} className="rounded-xl bg-white/12 p-3">
                      <span className="block text-[10px] text-cyan-100/80">{tile.label}</span>
                      <strong className="text-xl">{tile.value}</strong>
                      <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-white/18">
                        <motion.span
                          className="block h-full rounded-full bg-cyan-300"
                          initial={{ width: 0 }}
                          animate={{ width: tile.width }}
                          transition={{ duration: 1.2, delay: 0.6 + index * 0.15, ease: "easeOut" }}
                        />
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="relative py-6">
        <div className="container relative z-10 mx-auto px-6">
          <div className={`${glassCard} grid grid-cols-2 gap-6 p-6 text-center md:grid-cols-4 md:p-8`}>
            {trustItems.map((item, index) => (
              <motion.div
                key={item.value}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <strong className="block text-xl font-bold md:text-2xl">{item.value}</strong>
                <span className="text-sm text-white/70">{item.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="relative py-12 md:py-16">
        <div className="container relative z-10 mx-auto grid items-center gap-10 px-6 lg:grid-cols-2">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
            <p className="font-semibold uppercase tracking-[0.28em] text-cyan-300">Software built around your business</p>
            <h2 className="mt-5 text-3xl font-bold leading-tight md:text-4xl">Custom Software Solutions for Businesses in Black River</h2>
            <p className="mt-5 text-lg leading-8 text-white/78">
              A growing business can quickly outgrow spreadsheets, disconnected apps and manual processes. Double bookings,
              duplicated data, missed follow-ups and time-consuming reports make everyday work harder than it needs to be.
            </p>
            <p className="mt-4 text-lg leading-8 text-white/78">
              We start by understanding how your business operates. Then we define a practical software scope, plan the user
              experience and recommend the right solution for your requirements.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className={`${glassCard} p-8`}
          >
            <h3 className="text-2xl font-bold">What can the right software help you do?</h3>
            <ul className="mt-6 space-y-4">
              {softwareBenefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 leading-7 text-white/85">
                  <CheckCircle2 size={22} className="mt-0.5 shrink-0 text-cyan-300" />
                  {benefit}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section id="solutions" className="relative scroll-mt-28 overflow-hidden py-12 md:py-16 [perspective:2200px]">
        <DataNetworkBackground variant="light" className="opacity-80" />
        <div className="container relative z-10 mx-auto px-6">
          <SectionIntro
            kicker="What we develop"
            title="Our Custom Software Development Services"
            text="Choose a focused application or a connected business platform. Features and delivery scope are defined for each project."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {landingServices.map((service, index) => {
              const Icon = service.icon;
              const content = (
                <>
                  <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-hover-blue/70 to-transparent" />
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-hover-blue/20 text-cyan-200">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-5 text-xl font-bold">{service.title}</h3>
                  <p className="mt-3 leading-7 text-white/72">{service.text}</p>
                  {service.href && (
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-200">
                      Learn more <ArrowRight size={15} className="transition group-hover:translate-x-1" />
                    </span>
                  )}
                </>
              );
              return (
                <motion.article
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
                  whileHover={{ y: -10, rotateX: 5, rotateY: index % 2 === 0 ? 6 : -6 }}
                  className={`${glassCard} group relative overflow-hidden [transform-style:preserve-3d]`}
                >
                  {service.href ? (
                    <Link href={service.href} className="block h-full p-7">
                      {content}
                    </Link>
                  ) : (
                    <div className="h-full p-7">{content}</div>
                  )}
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="relative scroll-mt-28 py-12 md:py-16">
        <div className="container relative z-10 mx-auto px-6">
          <SectionIntro
            kicker="Industry focus"
            title="Software for Different Industries in Black River"
            text="We look at the workflows, users and operating conditions of your sector before recommending a software approach."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {landingIndustries.map((industry, index) => (
              <motion.div
                key={industry.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
                whileHover={{ y: -6 }}
                className="rounded-2xl border border-white/12 bg-white/8 p-6 backdrop-blur-xl"
              >
                <h3 className="text-lg font-bold">{industry.title}</h3>
                <p className="mt-2 leading-7 text-white/72">{industry.text}</p>
              </motion.div>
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
              <p className="font-semibold uppercase tracking-[0.28em] text-cyan-300">Why Macro Solution</p>
              <h2 className="mt-5 text-3xl font-bold leading-tight md:text-4xl">Technology that supports real business operations</h2>
              <p className="mt-5 leading-8 text-white/78">
                Macro Solution Ltd is a Mauritius-based IT company providing business technology across multiple sectors: business
                software, PRIMUS HR and payroll systems, POS, and IT infrastructure.
              </p>
              <p className="mt-4 leading-8 text-white/78">
                With more than 18 years of experience, we can help you find the right product, service scope and delivery approach
                for your requirements.
              </p>
              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-[#0000FF] transition hover:-translate-y-0.5 hover:bg-cyan-100"
              >
                Talk to our team <ArrowRight size={18} />
              </a>
            </div>
            <div>
              <h3 className="text-2xl font-bold">What to look for in a software partner</h3>
              <ul className="mt-6 space-y-4">
                {partnerChecklist.map((item) => (
                  <li key={item} className="flex items-start gap-3 leading-7 text-white/85">
                    <ShieldCheck size={22} className="mt-0.5 shrink-0 text-cyan-300" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="relative scroll-mt-28 overflow-hidden py-12 md:py-16 [perspective:1800px]">
        <DataNetworkBackground variant="dark" className="opacity-70" />
        <div className="container relative z-10 mx-auto px-6">
          <SectionIntro
            kicker="Our process"
            title="Our Software Development Process"
            text="A clear structure helps both sides understand what is being built, when it will be delivered and how success is measured."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step, index) => (
              <motion.article
                key={step.title}
                initial={{ opacity: 0, y: 30, rotateX: 12 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                whileHover={{ y: -10, rotateY: index % 2 === 0 ? -6 : 6 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className={`${glassCard} p-7`}
              >
                <span className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200">Step 0{index + 1}</span>
                <h3 className="mt-4 text-xl font-bold">{step.title}</h3>
                <p className="mt-3 leading-7 text-white/72">{step.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ: native <details> keeps every answer in the HTML for search engines */}
      <section id="faq" className="relative scroll-mt-28 py-12 md:py-16">
        <div className="container relative z-10 mx-auto px-6">
          <SectionIntro
            kicker="Frequently asked questions"
            title="Custom Software Development FAQs"
            text="Answers to common questions from businesses considering a custom software project in Black River and Mauritius."
          />
          <div className="mx-auto mt-10 max-w-3xl space-y-3">
            {blackRiverFaqs.map((faq, index) => (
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

      {/* CTA */}
      <section className="relative py-10 md:py-14">
        <div className="container relative z-10 mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 rounded-[2rem] border border-white/15 bg-gradient-to-br from-white/15 to-white/5 p-8 shadow-[0_30px_90px_rgba(0,0,0,0.25)] backdrop-blur-xl md:flex-row md:items-center md:p-12"
          >
            <div>
              <h2 className="text-3xl font-bold md:text-4xl">Have a business process that needs a better solution?</h2>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-white/78">
                Tell us what you want to improve. Start with one workflow, one application or a wider business technology project.
              </p>
            </div>
            <a
              href="#contact"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-white px-7 py-3 font-semibold text-[#0000FF] transition hover:-translate-y-0.5 hover:bg-cyan-100"
            >
              Request a consultation <ArrowRight size={18} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative scroll-mt-28 overflow-hidden py-12 md:py-16 [perspective:1800px]">
        <DataNetworkBackground variant="light" className="opacity-85" />
        <div className="container relative z-10 mx-auto px-6">
          <SectionIntro
            kicker="Start a conversation"
            title="Discuss Your Custom Software Project"
            text="Share a few details and our team will follow up to understand your requirements."
          />
          <div className="mt-10 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className={`${glassCard} h-fit p-8`}
            >
              <h3 className="text-2xl font-bold">Contact Macro Solution Ltd</h3>
              <p className="mt-3 text-white/72">Your technology partner in Mauritius.</p>
              <div className="mt-6 space-y-4">
                <a href={`mailto:${company.email}`} className="flex items-center gap-3 font-semibold text-white transition hover:text-cyan-200">
                  <Mail size={20} className="shrink-0 text-cyan-300" /> {company.email}
                </a>
                <a href="tel:+23057680610" className="flex items-center gap-3 font-semibold text-white transition hover:text-cyan-200">
                  <Phone size={20} className="shrink-0 text-cyan-300" /> +230 57680 610
                </a>
                <a href="tel:+23057632872" className="flex items-center gap-3 font-semibold text-white transition hover:text-cyan-200">
                  <Phone size={20} className="shrink-0 text-cyan-300" /> +230 5763 2872
                </a>
                <a
                  href={company.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3 text-white/85 transition hover:text-cyan-200"
                >
                  <MapPin size={20} className="mt-0.5 shrink-0 text-cyan-300" /> {company.address}
                </a>
              </div>
              <p className="mt-6 text-sm leading-6 text-white/60">
                We support businesses in Black River and across Mauritius.
              </p>
            </motion.div>

            <ContactForm source="Black River landing page" />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
