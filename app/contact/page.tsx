"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { Clock, Mail, MapPin, Phone, Settings, ShieldCheck } from "lucide-react";

import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import DataNetworkBackground from "@/components/DataNetworkBackground";
import TechPageBackground from "@/components/TechPageBackground";
import { getCompanyProfile } from "@/components/companyProfile";
import { fadeUp, stagger } from "@/components/motion";
import { useLang } from "@/components/useLang";

const ContactScrollHero3D = dynamic(() => import("@/components/ContactScrollHero3D"), {
  ssr: false,
  loading: () => <div aria-hidden="true" className="min-h-[34rem] md:min-h-[42rem]" />,
});

const responseIcons = [Clock, Settings, ShieldCheck];

const copy = {
  en: {
    email: "Email",
    phone: "Phone",
    address: "Address",
    title: "Let's talk about your next system",
    intro:
      "Whether you need POS software, payroll compliance, ERP, mobile apps, document management, fuel industry software, IT security, hardware, networks, or infrastructure support, we can help you define the right path.",
    responseItems: [
      { title: "Business Discovery", text: "We clarify your business vision, workflows, users, timelines, and system requirements." },
      { title: "Tailored Solution", text: "You get a focused plan for ERP, POS, payroll, HRMS, DMS, cloud, security, or custom software." },
      { title: "Reliable Implementation", text: "Implementation, support, security, training, hardware, and network guidance stay aligned with your business." },
    ],
    getInTouch: "Get in Touch",
    reachTitle: "Reach our team by email, phone, or in person.",
    steps: ["Tell us your goals", "Share your workflow", "Plan the right solution"],
    step: "Step",
  },
  fr: {
    email: "E-mail",
    phone: "Téléphone",
    address: "Adresse",
    title: "Parlons de votre prochain système",
    intro:
      "Logiciel de point de vente, conformité de la paie, ERP, applications mobiles, gestion documentaire, logiciels pour le secteur des carburants, sécurité informatique, matériel, réseaux ou infrastructure : nous vous aidons à définir la bonne approche.",
    responseItems: [
      { title: "Analyse de vos besoins", text: "Nous clarifions votre vision, vos processus, vos utilisateurs, vos délais et vos exigences techniques." },
      { title: "Solution sur mesure", text: "Vous recevez un plan précis pour votre ERP, POS, paie, HRMS, DMS, cloud, sécurité ou logiciel sur mesure." },
      { title: "Mise en œuvre fiable", text: "Déploiement, support, sécurité, formation, matériel et réseaux restent alignés sur vos objectifs." },
    ],
    getInTouch: "Contactez-nous",
    reachTitle: "Joignez notre équipe par e-mail, par téléphone ou en personne.",
    steps: ["Présentez vos objectifs", "Décrivez vos processus", "Définissons la bonne solution"],
    step: "Étape",
  },
};

export default function ContactPage() {
  const lang = useLang();
  const t = copy[lang];
  const { company } = getCompanyProfile(lang);
  const contactCards = [
    { icon: Mail, label: t.email, value: company.email },
    { icon: Phone, label: t.phone, value: company.phone },
    { icon: MapPin, label: t.address, value: company.address },
  ];
  const responseItems = t.responseItems.map((item, index) => ({ ...item, icon: responseIcons[index] }));

  return (
    <main className="relative isolate overflow-x-clip bg-[#0000FF] text-white">
      <TechPageBackground variant="ecosystem" />

      <Navbar />

      <section className="relative overflow-hidden pb-14 pt-40 text-white [perspective:1800px] md:pb-16 md:pt-48">
        <DataNetworkBackground variant="light" className="opacity-85" />
        <div className="container relative z-10 mx-auto grid gap-10 px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <motion.h2 variants={fadeUp} className="text-4xl font-bold">
              {t.title}
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-5 text-lg leading-8 text-white/72">
              {t.intro}
            </motion.p>

            <div className="mt-10 space-y-4">
              {contactCards.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.label}
                    variants={fadeUp}
                    whileHover={{ y: -6, rotateX: 4, rotateY: index % 2 === 0 ? -4 : 4 }}
                    className="flex items-center gap-4 rounded-[1.8rem] border border-white/10 bg-white/8 p-5 shadow-[0_24px_70px_rgba(0,0,0,0.2)] backdrop-blur-xl"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-button-blue/10 text-cyan-200">
                      <Icon size={22} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-widest text-white/50">{item.label}</p>
                      <p className="mt-1 font-bold text-white">{item.value}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

            <ContactForm />
        </div>
      </section>

      <ContactScrollHero3D />

      <section className="relative overflow-hidden py-14 text-white md:py-20">
        <DataNetworkBackground variant="dark" className="opacity-72" />
        <div className="container relative z-10 mx-auto px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {responseItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -10, rotateY: index % 2 === 0 ? 6 : -6, rotateX: 5 }}
                  viewport={{ once: true }}
                  className="rounded-[2rem] border border-white/10 bg-white/8 p-8 backdrop-blur-xl"
                >
                  <Icon className="text-hover-blue" size={32} />
                  <h3 className="mt-6 text-2xl font-bold">{item.title}</h3>
                  <p className="mt-4 leading-7 text-white/72">{item.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-16 text-white [perspective:1800px] md:py-20">
        <DataNetworkBackground variant="light" className="opacity-85" />
        <div className="container relative z-10 mx-auto px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-semibold uppercase tracking-[0.3em] text-cyan-300">{t.getInTouch}</p>
            <h2 className="mt-5 text-3xl font-bold md:text-5xl">{t.reachTitle}</h2>
          </div>
          <div className="mt-10 grid gap-8 md:mt-12 lg:grid-cols-3">
            {t.steps.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 30, rotateX: 12 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                whileHover={{ y: -12, rotateY: index % 2 === 0 ? -8 : 8 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="rounded-[2rem] border border-white/12 bg-white/8 p-8 shadow-[0_30px_100px_rgba(0,0,0,0.22)] backdrop-blur-xl"
              >
                <div className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200">{t.step} 0{index + 1}</div>
                <h3 className="mt-6 text-2xl font-bold">{item}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}



