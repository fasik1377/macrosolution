"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import dynamic from "next/dynamic";
import { Banknote, BadgePercent, CalendarRange, ClipboardList, CreditCard, UserRound, ShieldCheck, ChartColumn, BadgeCheck, ScanLine, CheckCircle } from "lucide-react";
import { useRef, type CSSProperties } from "react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HomeTechBackground from "@/components/HomeTechBackground";
import { useLang } from "@/components/useLang";

const copy = {
  en: {
    payrollFeatures: [
      "Bank transfer statements",
      "Tax calculating & filing (PAYE)",
      "Multiple payroll period support",
      "MNS / CNP compatibility",
      "Customisable pay-slips",
      "Employee Self-Service portal",
      "Role-based user profiles",
      "Management dashboards & reports",
      "Payroll compliance & audit",
      "Biometric device integration",
    ],
    payrollEyebrow: "Payroll Processing Engine",
    payrollText: "Payroll automation with statutory compliance, reports and employee self-service, all in one system.",
    aboutBadge: "About Macro Solution",
    aboutHeading: "Mauritius-based IT solutions for smarter business growth.",
    aboutP1:
      "Macro Solution Ltd is a Mauritius-based IT company specialising in end-to-end technology solutions for businesses across multiple sectors.",
    aboutP2:
      "We design, develop and deploy robust software, PRIMUS - HR & Payroll systems, General Insurance, M-POS and IT Infrastructure, empowering organisations to operate smarter and grow faster.",
    aboutPoints: [
      "Our flagship product PRIMUS serves leading organisations including SBI Mauritius, New India Assurance, and various sectors.",
      "Address: 9th Floor, Astor Court, Block B, Lislet Geoffrey St, Port Louis, Mauritius.",
    ],
    stackEyebrow: "One Technology Partner",
    stackHeading: "Complete Business Technology Stack",
    stackText:
      "ERP, POS, Payroll, HRMS, mobile apps, web platforms, DMS, cloud, IT security, hardware, networks, and fuel industry systems under one technology partner.",
    stackItems: ["Custom Software", "Mobile Apps", "Cloud & Security", "Business Automation"],
    yearsLabel: "18+ Years",
    yearsValue: "Experience",
    sectorLabel: "Multi-Sector",
    sectorValue: "Business Impact",
    innovation: "Innovation + Execution",
    ecosystemBadge: "Web, Mobile & Cloud",
    ecosystemHeading: "Software that fits the way your business works.",
    ecosystemText:
      "Web platforms, mobile apps, cloud services and secure infrastructure, designed to work together and supported by our team in Mauritius.",
    exploreSolutions: "Explore Solutions",
    viewPortfolio: "View Portfolio",
    leadershipBadge: "Leadership Team",
    leadershipHeading: "The People Behind Our Success",
    leadershipText: "Meet the leadership shaping Macro Solution's growth, project excellence and trusted client partnerships.",
    orgNode: "Org Node",
    leadership: "Leadership",
    active: "Active",
    leaders: [
      {
        role: "Director",
        description:
          "Visionary leader driving Macro Solution's strategic growth and technology partnerships across Mauritius.",
      },
      {
        role: "Project Manager",
        description:
          "Overseeing delivery of complex IT projects, ensuring quality, timelines and client satisfaction.",
      },
    ],
  },
  fr: {
    payrollFeatures: [
      "Relevés de virements bancaires",
      "Calcul et déclaration fiscale (PAYE)",
      "Plusieurs périodes de paie",
      "Compatibilité MNS / CNP",
      "Fiches de paie personnalisables",
      "Portail libre-service employé",
      "Profils utilisateurs par rôle",
      "Tableaux de bord et rapports",
      "Conformité et audit de la paie",
      "Intégration biométrique",
    ],
    payrollEyebrow: "Moteur de traitement de la paie",
    payrollText: "Automatisation de la paie avec conformité statutaire, rapports et libre-service employé, dans un seul système.",
    aboutBadge: "À propos de Macro Solution",
    aboutHeading: "Des solutions informatiques mauriciennes pour une croissance plus intelligente.",
    aboutP1:
      "Macro Solution Ltd est une société informatique basée à Maurice, spécialisée dans les solutions technologiques de bout en bout pour les entreprises de nombreux secteurs.",
    aboutP2:
      "Nous concevons, développons et déployons des logiciels robustes, PRIMUS - systèmes RH et paie, assurance générale, M-POS et infrastructure informatique, pour aider les organisations à travailler plus efficacement et à croître plus rapidement.",
    aboutPoints: [
      "Notre produit phare PRIMUS est utilisé par des organisations de premier plan, dont SBI Mauritius et New India Assurance, dans divers secteurs.",
      "Adresse : 9e étage, Astor Court, Bloc B, Lislet Geoffrey St, Port-Louis, Maurice.",
    ],
    stackEyebrow: "Un seul partenaire technologique",
    stackHeading: "Une offre technologique complète",
    stackText:
      "ERP, PDV, paie, SIRH, applications mobiles, plateformes web, GED, cloud, sécurité informatique, matériel, réseaux et systèmes pour le secteur pétrolier, avec un seul partenaire.",
    stackItems: ["Logiciels sur mesure", "Applications mobiles", "Cloud et sécurité", "Automatisation"],
    yearsLabel: "18+ ans",
    yearsValue: "D'expérience",
    sectorLabel: "Multisectoriel",
    sectorValue: "Impact métier",
    innovation: "Innovation + Exécution",
    ecosystemBadge: "Web, mobile et cloud",
    ecosystemHeading: "Des logiciels adaptés à votre façon de travailler.",
    ecosystemText:
      "Plateformes web, applications mobiles, services cloud et infrastructure sécurisée, conçus pour fonctionner ensemble et soutenus par notre équipe à Maurice.",
    exploreSolutions: "Découvrir nos solutions",
    viewPortfolio: "Voir nos réalisations",
    leadershipBadge: "Équipe de direction",
    leadershipHeading: "Les personnes derrière notre réussite",
    leadershipText:
      "Découvrez l'équipe de direction qui porte la croissance de Macro Solution, l'excellence de ses projets et des partenariats clients de confiance.",
    orgNode: "Organigramme",
    leadership: "Direction",
    active: "Actif",
    leaders: [
      {
        role: "Directeur",
        description:
          "Une vision stratégique au service de la croissance de Macro Solution et de ses partenariats technologiques à Maurice.",
      },
      {
        role: "Chef de projet",
        description:
          "Supervise la livraison de projets informatiques complexes en garantissant la qualité, le respect des délais et la satisfaction des clients.",
      },
    ],
  },
};

const payrollFeatureStyles = [
  { icon: Banknote, color: "from-sky-100 via-sky-300 to-blue-500" },
  { icon: BadgePercent, color: "from-cyan-200 via-sky-500 to-blue-700" },
  { icon: CalendarRange, color: "from-blue-200 via-blue-500 to-indigo-800" },
  { icon: ClipboardList, color: "from-sky-300 via-blue-600 to-[#063b8c]" },
  { icon: CreditCard, color: "from-cyan-100 via-cyan-500 to-blue-800" },
  { icon: UserRound, color: "from-blue-100 via-sky-500 to-[#082f7a]" },
  { icon: ShieldCheck, color: "from-sky-200 via-blue-500 to-blue-950" },
  { icon: ChartColumn, color: "from-cyan-200 via-sky-600 to-indigo-900" },
  { icon: BadgeCheck, color: "from-blue-200 via-[#0096FF] to-[#06418f]" },
  { icon: ScanLine, color: "from-sky-100 via-blue-400 to-[#0b3b8a]" },
];

function SectionLoader({ className = "min-h-[24rem]" }: { className?: string }) {
  return <div aria-hidden="true" className={className} />;
}

const HeroSoftwareBackground3D = dynamic(() => import("@/components/HeroSoftwareBackground3D"), {
  ssr: false,
  loading: () => null,
});

const WebMobileShowcase3D = dynamic(() => import("@/components/WebMobileShowcase3D"), {
  ssr: false,
  loading: () => <SectionLoader className="min-h-[36rem] md:min-h-[44rem]" />,
});

const PrimusModules3D = dynamic(() => import("@/components/PrimusModules3D"), {
  ssr: false,
  loading: () => <SectionLoader />,
});

const ProductPortfolio3D = dynamic(() => import("@/components/ProductPortfolio3D"), {
  ssr: false,
  loading: () => <SectionLoader />,
});

const IndustriesWeServe3D = dynamic(() => import("@/components/IndustriesWeServe3D"), {
  ssr: false,
  loading: () => <SectionLoader />,
});

const ProfessionalServices3D = dynamic(() => import("@/components/ProfessionalServices3D"), {
  ssr: false,
  loading: () => <SectionLoader />,
});

const Clients3DSlider = dynamic(() => import("@/components/Clients3DSlider"), {
  ssr: false,
  loading: () => <SectionLoader className="min-h-[30rem]" />,
});

const MissionVision3D = dynamic(() => import("@/components/MissionVision3D"), {
  ssr: false,
  loading: () => <SectionLoader />,
});

type ShardDirection = {
  x: -1 | 0 | 1;
  y: -1 | 0 | 1;
};

function EcosystemShard({
  direction,
  index,
  shardDistance,
  shardFade,
}: {
  direction: ShardDirection;
  index: number;
  shardDistance: MotionValue<number>;
  shardFade: MotionValue<number>;
}) {
  const shardX = useTransform(shardDistance, (value) => direction.x * value);
  const shardY = useTransform(shardDistance, (value) => direction.y * value);
  const shardRotate = useTransform(shardDistance, (value) => (direction.x + direction.y) * 0.14 * value);

  return (
    <motion.div
      className="pointer-events-none absolute rounded-[1.25rem] border border-cyan-100/12 bg-[linear-gradient(180deg,rgba(125,211,252,0.18),rgba(14,165,233,0.04))] shadow-[0_18px_40px_rgba(0,0,0,0.12)]"
      initial={{ opacity: 0.4 }}
      animate={{ opacity: [0.22, 0.4, 0.22] }}
      transition={{ duration: 4 + index * 0.18, repeat: Infinity, ease: "easeInOut" }}
      style={{
        left: direction.x === -1 ? "10%" : direction.x === 0 ? "38%" : "66%",
        top: direction.y === -1 ? "10%" : direction.y === 0 ? "38%" : "66%",
        width: direction.x === 0 ? "24%" : "18%",
        height: direction.y === 0 ? "24%" : "18%",
        x: shardX,
        y: shardY,
        opacity: shardFade,
        rotate: shardRotate,
      }}
    />
  );
}

export default function Home() {
  const lang = useLang();
  const t = copy[lang];
  const ecosystemSectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress: ecosystemScrollProgress } = useScroll({
    target: ecosystemSectionRef,
    offset: ["start end", "end start"],
  });
  const ecosystemCardScale = useTransform(ecosystemScrollProgress, [0, 0.35, 0.7, 1], [1, 1, 0.98, 0.92]);
  const ecosystemCardRotateX = useTransform(ecosystemScrollProgress, [0, 0.45, 1], [0, 0, -10]);
  const ecosystemCardRotateY = useTransform(ecosystemScrollProgress, [0, 0.5, 1], [0, 0, 8]);
  const shardDistance = useTransform(ecosystemScrollProgress, [0, 0.45, 0.75, 1], [0, 0, 44, 96]);
  const shardFade = useTransform(ecosystemScrollProgress, [0, 0.45, 0.75, 1], [1, 1, 0.96, 0.84]);

  const leadershipTeam = [
    {
      initials: "RK",
      name: "Ranjith Kumar",
      ...t.leaders[0],
      accent: "from-[#0b5ed7] via-[#083b8a] to-[#36c2ff]",
    },
    {
      initials: "AN",
      name: "Ashvin Nurkoo",
      ...t.leaders[1],
      accent: "from-[#7c3aed] via-[#0b5ed7] to-[#4d9fff]",
    },
  ];
  const renderLeadershipCard = (leader: (typeof leadershipTeam)[number], index: number) => (
    <motion.article
      key={leader.name}
      initial={{ opacity: 0, y: 32, rotateY: index === 0 ? -14 : 14, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, rotateY: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      whileHover={{ y: -10, rotateX: index === 0 ? 5 : 6, rotateY: index === 0 ? -6 : 6, scale: 1.02 }}
      transition={{ duration: 1.05, ease: "easeOut", delay: index * 0.08 }}
      className={`group relative mx-auto w-full max-w-[19rem] overflow-hidden border border-white/24 bg-gradient-to-br ${leader.accent} p-5 shadow-[0_28px_80px_rgba(0,0,0,0.24)] backdrop-blur-xl [transform-style:preserve-3d] ${index === 0 ? "[clip-path:polygon(12%_0,100%_0,100%_78%,88%_100%,0_100%,0_16%)]" : "[clip-path:polygon(0_0,88%_0,100%_18%,100%_100%,12%_100%,0_82%)]"}`}
    >
      <motion.div
        animate={{ opacity: [0.2, 0.34, 0.2] }}
        transition={{ duration: 9.6, repeat: Infinity, ease: "easeInOut", delay: index * 0.28 }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.34),transparent_38%),radial-gradient(circle_at_78%_82%,rgba(255,255,255,0.18),transparent_42%)]"
      />
      <div className={`absolute inset-[1px] bg-[linear-gradient(145deg,rgba(255,255,255,0.2),rgba(255,255,255,0.04)_28%,rgba(2,8,24,0.18)_100%)] ${index === 0 ? "[clip-path:polygon(12%_0,100%_0,100%_78%,88%_100%,0_100%,0_16%)]" : "[clip-path:polygon(0_0,88%_0,100%_18%,100%_100%,12%_100%,0_82%)]"}`} />
      <div className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${leader.accent}`} />
      <div className="absolute inset-y-5 left-4 w-px bg-[linear-gradient(180deg,transparent,rgba(196,233,255,0.7),transparent)]" />
      <div className="absolute inset-x-5 bottom-4 h-px bg-[linear-gradient(90deg,transparent,rgba(196,233,255,0.4),transparent)]" />
      <motion.div
        animate={{ transform: ["translateX(-115%)", "translateX(125%)"] }}
        transition={{ duration: 12.5, repeat: Infinity, ease: "linear", delay: index * 0.55 }}
        className="absolute inset-y-0 w-20 skew-x-[-20deg] bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.14),transparent)] blur-md"
      />

      <div className="relative z-10 [transform:translateZ(26px)]">
        <div className="flex items-start justify-between gap-3">
          <motion.div
            animate={{ transform: ["translateY(0px) scale(1) rotate(0deg)", `translateY(-3px) scale(1.04) rotate(${index === 0 ? 5 : 3}deg)`, "translateY(0px) scale(1) rotate(0deg)"] }}
            transition={{ duration: 9.4, repeat: Infinity, ease: "easeInOut", delay: index * 0.2 }}
            className={`relative flex h-14 w-14 items-center justify-center border border-white/24 bg-white/18 text-base font-black text-white shadow-[0_18px_34px_rgba(11,94,215,0.24)] backdrop-blur-md ${index === 0 ? "[clip-path:polygon(16%_0,100%_0,100%_82%,84%_100%,0_100%,0_18%)]" : "[clip-path:polygon(0_0,84%_0,100%_18%,100%_100%,16%_100%,0_82%)]"}`}
          >
            <div className="absolute inset-[1px] bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,0.34),transparent_48%)]" />
            <span className="relative">{leader.initials}</span>
          </motion.div>
          <span
            className="rounded-full border border-white/24 bg-white/16 px-3 py-1 text-[8px] font-bold uppercase tracking-[0.24em] text-white"
          >
            {t.orgNode}
          </span>
        </div>

        <div className="mt-5">
          <p className="text-[9px] font-semibold uppercase tracking-[0.34em] text-cyan-100">{leader.role}</p>
          <h3 className="mt-2 text-xl font-bold text-white">{leader.name}</h3>
        </div>

        <p className="mt-4 text-sm leading-6 text-white/90">{leader.description}</p>

        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="rounded-full border border-white/24 bg-white/16 px-3 py-1 text-[8px] font-bold uppercase tracking-[0.24em] text-white">{t.leadership}</span>
          <span
            className="text-[8px] font-bold uppercase tracking-[0.28em] text-white/80"
          >
            {t.active}
          </span>
        </div>
      </div>
    </motion.article>
  );

  return (
    <main className="relative overflow-x-clip bg-[#0000FF] text-white">
      <HomeTechBackground fixed className="z-0" />

      <Navbar />

      <section className="relative overflow-hidden pb-14 pt-16 text-white md:pb-20">
        <HeroSoftwareBackground3D />
        <motion.div
          aria-hidden="true"
          animate={{ transform: ["rotate(0deg)", "rotate(360deg)"] }}
          transition={{ duration: 52, repeat: Infinity, ease: "linear" }}
          className="absolute left-1/2 top-1/2 h-[58rem] w-[58rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
        />
        <motion.div
          aria-hidden="true"
          animate={{ transform: ["rotate(360deg)", "rotate(0deg)"] }}
          transition={{ duration: 46, repeat: Infinity, ease: "linear" }}
          className="absolute left-1/2 top-1/2 h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-sky-300/20"
        />

        <div className="container relative z-10 mx-auto px-4 sm:px-6">
          <div className="relative h-[680px] sm:mt-4 sm:h-[880px] md:mt-8 md:h-[980px]">
            <div className="absolute left-1/2 top-1/2 h-[18rem] w-[18rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/14 sm:h-[34rem] sm:w-[34rem] md:h-[46rem] md:w-[46rem]" />
            <div className="absolute left-1/2 top-1/2 h-[20rem] w-[20rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-sky-300/20 sm:h-[40rem] sm:w-[40rem] md:h-[54rem] md:w-[54rem]" />

            <div
              className="payroll-orbit absolute left-1/2 top-1/2 h-[18rem] w-[18rem] sm:h-[34rem] sm:w-[34rem] md:h-[46rem] md:w-[46rem]"
            >
              {payrollFeatureStyles.map((style, index) => ({ ...style, label: t.payrollFeatures[index] })).map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="payroll-orbit-position"
                    style={{ "--orbit-angle": `${index * 36}deg` } as CSSProperties}
                  >
                    <motion.div
                      whileHover={{ scale: 1.06 }}
                      className="payroll-orbit-card relative flex h-20 w-20 items-center justify-center rounded-full border border-white/30 p-2 text-center text-[8px] font-bold text-white shadow-[0_18px_50px_rgba(8,59,138,0.38)] backdrop-blur-xl sm:h-32 sm:w-32 sm:p-3 sm:text-xs md:h-40 md:w-40 md:p-4 md:text-sm"
                    >
                      <div className={`absolute inset-2 rounded-full bg-gradient-to-br ${item.color} opacity-95`} />
                      <div className="absolute inset-2 rounded-full bg-[linear-gradient(180deg,rgba(3,16,48,0.1),rgba(3,16,48,0.46))]" />
                      <div className="absolute inset-[1px] rounded-full border border-white/24" />
                      <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.34),transparent_68%)]" />
                      <div className="payroll-orbit-content relative z-10 flex flex-col items-center gap-1 leading-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] sm:gap-2 sm:leading-5">
                        <Icon size={14} strokeWidth={2.4} className="text-white drop-shadow-[0_6px_12px_rgba(0,0,0,0.38)] sm:h-6 sm:w-6" />
                        <span className="max-w-[7.5rem]">{item.label}</span>
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </div>

            <div className="absolute left-1/2 top-1/2 z-10 w-[9.5rem] -translate-x-1/2 -translate-y-1/2 rounded-[1rem] border border-white/16 bg-[linear-gradient(180deg,rgba(255,255,255,0.16),rgba(255,255,255,0.08))] p-3 text-center shadow-[0_30px_90px_rgba(0,0,0,0.22)] backdrop-blur-xl sm:w-[22rem] sm:rounded-[2rem] sm:p-7 md:w-[28rem] md:p-8">
              <p className="text-[7px] font-semibold uppercase tracking-[0.16em] text-cyan-100 sm:text-sm sm:tracking-[0.35em]">{t.payrollEyebrow}</p>
              <h2 className="mt-2 text-lg font-bold sm:mt-4 sm:text-3xl md:text-4xl">PRIMUS PAY</h2>
              <p className="mt-2 text-[9px] leading-4 text-white/78 sm:mt-5 sm:text-base sm:leading-6">
                {t.payrollText}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="relative overflow-hidden pb-14 pt-8 text-white [perspective:2200px] md:pb-20 md:pt-12">
        <motion.div
          aria-hidden="true"
          animate={{ transform: ["scale(0.96) rotate(0deg)", "scale(1.04) rotate(180deg)", "scale(0.96) rotate(360deg)"] }}
          transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
          className="absolute left-1/2 top-1/2 h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/8 shadow-[0_0_80px_rgba(77,159,255,0.12)] md:h-[42rem] md:w-[42rem]"
        />

        <div className="container relative z-10 mx-auto grid items-center gap-10 px-4 sm:px-6 md:gap-16 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial={{ opacity: 0, y: 40, rotateX: 12 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative overflow-hidden rounded-[1.5rem] border border-white/12 bg-white/8 p-5 shadow-[0_30px_120px_rgba(0,0,0,0.24)] backdrop-blur-xl [transform-style:preserve-3d] sm:p-8 md:rounded-[2rem] md:p-10"
          >
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),transparent_45%,rgba(77,159,255,0.08))]" />
            <div className="absolute -right-14 -top-14 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-16 -left-10 h-44 w-44 rounded-full bg-cyan-300/10 blur-3xl" />

            <div className="relative [transform:translateZ(32px)]">
              <span className="inline-flex rounded-full border border-cyan-300/18 bg-cyan-300/8 px-5 py-2 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200">
                {t.aboutBadge}
              </span>

              <h2 className="mt-6 text-2xl font-bold leading-tight sm:text-3xl md:text-5xl">
                {t.aboutHeading}
              </h2>

              <p className="mt-5 text-base leading-relaxed text-white/75 sm:mt-6 sm:text-lg">
                {t.aboutP1}
              </p>

              <p className="mt-5 text-base leading-relaxed text-white/75 sm:text-lg">
                {t.aboutP2}
              </p>

              <div className="mt-10 space-y-4">
                {t.aboutPoints.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.55, delay: index * 0.08, ease: "easeOut" }}
                    whileHover={{ x: 8, scale: 1.01 }}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/6 px-4 py-4 text-white/88 backdrop-blur-md"
                  >
                    <CheckCircle className="shrink-0 text-cyan-300" />
                    <span>{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
            </motion.div>

          <div className="relative h-[650px] [perspective:1800px] sm:h-[700px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.88, rotateX: 18, rotateY: -18 }}
              whileInView={{ opacity: 1, scale: 1, rotateX: 0, rotateY: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              whileHover={{ rotateX: 6, rotateY: -8, y: -10 }}
              className="absolute left-1/2 top-0 h-[29rem] w-[min(90vw,34rem)] -translate-x-1/2 overflow-hidden rounded-[1.5rem] border border-white/12 bg-white/8 p-5 shadow-[0_40px_120px_rgba(0,0,0,0.28)] backdrop-blur-xl [transform-style:preserve-3d] sm:top-1/2 sm:h-[26rem] sm:-translate-y-1/2 sm:rounded-[2rem] sm:p-6"
            >
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),transparent_45%,rgba(77,159,255,0.08))]" />
              <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent" />
              <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-white/10 blur-3xl" />
              <div className="absolute -bottom-14 -left-12 h-40 w-40 rounded-full bg-cyan-300/10 blur-3xl" />

              <div className="relative flex h-full flex-col justify-between [transform:translateZ(36px)]">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200">{t.stackEyebrow}</p>
                  <h3 className="mt-4 text-2xl font-bold sm:text-4xl">{t.stackHeading}</h3>
                  <p className="mt-5 text-white/72">
                    {t.stackText}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {t.stackItems.map((item, index) => (
                    <motion.div
                      key={item}
                      animate={{ transform: ["translateY(0px)", `translateY(${index % 2 === 0 ? -5 : 5}px)`, "translateY(0px)"] }}
                      transition={{ duration: 9.6 + index * 0.45, repeat: Infinity, ease: "easeInOut" }}
                      className="rounded-[1.2rem] border border-white/10 bg-white/8 px-4 py-4 text-sm font-semibold text-white/88 shadow-[0_16px_40px_rgba(0,0,0,0.12)]"
                    >
                      {item}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ transform: ["translateY(0px) rotate(0deg)", "translateY(-7px) rotate(4deg)", "translateY(-14px) rotate(0deg)", "translateY(-7px) rotate(-4deg)", "translateY(0px) rotate(0deg)"] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="mobile-card-stable absolute bottom-0 left-0 w-[48%] rounded-[1.4rem] border border-white/12 bg-[linear-gradient(135deg,rgba(11,94,215,0.88),rgba(77,159,255,0.78))] p-4 shadow-[0_26px_80px_rgba(11,94,215,0.28)] sm:bottom-auto sm:left-2 sm:top-14 sm:w-auto sm:rounded-[1.6rem] sm:p-5 md:left-6"
            >
              <p className="text-sm uppercase tracking-[0.35em] text-white/75">{t.yearsLabel}</p>
              <p className="mt-3 text-xl font-bold sm:text-3xl">{t.yearsValue}</p>
            </motion.div>

            <motion.div
              animate={{ transform: ["translateY(0px) rotate(0deg)", "translateY(6px) rotate(-3deg)", "translateY(12px) rotate(0deg)", "translateY(6px) rotate(3deg)", "translateY(0px) rotate(0deg)"] }}
              transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
              className="mobile-card-stable absolute bottom-0 right-0 w-[48%] rounded-[1.4rem] border border-white/12 bg-[linear-gradient(135deg,rgba(125,211,252,0.9),rgba(0,150,255,0.82),rgba(6,67,140,0.78))] p-4 shadow-[0_26px_80px_rgba(8,59,138,0.28)] sm:bottom-12 sm:w-auto sm:rounded-[1.6rem] sm:p-5 md:right-4"
            >
              <p className="text-sm uppercase tracking-[0.35em] text-white/75">{t.sectorLabel}</p>
              <p className="mt-3 text-xl font-bold sm:text-3xl">{t.sectorValue}</p>
            </motion.div>

            <motion.div
              animate={{ transform: ["translateX(0px) translateY(0px)", "translateX(8px) translateY(-10px)", "translateX(0px) translateY(0px)"] }}
              transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-12 top-8 hidden rounded-[1.4rem] border border-cyan-300/18 bg-white/10 px-5 py-4 text-sm font-semibold text-cyan-200 shadow-[0_18px_60px_rgba(77,159,255,0.16)] backdrop-blur-md md:block"
            >
              {t.innovation}
            </motion.div>
          </div>
        </div>
      </section>
      <WebMobileShowcase3D />

<section className="relative overflow-hidden pb-4 pt-14 text-white md:pt-20">
        <div className="container relative z-10 mx-auto px-6">
          <div className="relative mx-auto min-h-[640px] overflow-hidden rounded-[2.4rem] border border-cyan-100/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02)_18%,rgba(2,10,28,0.24)_52%,rgba(1,8,20,0.58)_100%)] shadow-[0_40px_140px_rgba(0,0,0,0.3)] backdrop-blur-xl">
            <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(196,233,255,0.85),transparent)]" />

            <motion.div
              animate={{ transform: ["rotate(0deg)", "rotate(360deg)"] }}
              transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
              className="absolute left-[18%] top-[20%] h-52 w-52 rounded-full border border-cyan-100/18"
            />
            <motion.div
              animate={{ transform: ["rotate(360deg)", "rotate(0deg)"] }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              className="absolute left-[18%] top-[20%] h-72 w-72 rounded-full border border-cyan-100/10"
            />
            <motion.div
              animate={{ transform: ["translateY(0px) rotateY(0deg)", "translateY(-10px) rotateY(8deg)", "translateY(0px) rotateY(0deg)"] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-[13%] top-[16%] h-24 w-24 rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.7),rgba(11,59,138,0.18)_55%,transparent_70%)] shadow-[0_0_80px_rgba(34,211,238,0.2)]"
            >
              <div className="absolute inset-[10px] rounded-full border border-cyan-100/18" />
              <div className="absolute left-[48%] top-0 h-full w-px bg-cyan-100/16" />
              <div className="absolute top-[48%] left-0 h-px w-full bg-cyan-100/16" />
            </motion.div>

            <motion.div
              animate={{ transform: ["translateY(0px) rotate(0deg)", "translateY(-12px) rotate(3deg)", "translateY(0px) rotate(0deg)"] }}
              transition={{ duration: 7.2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-[11%] top-[52%] w-40 rounded-[1.5rem] border border-cyan-100/12 bg-[#061731]/70 p-4 shadow-[0_26px_70px_rgba(0,0,0,0.26)] backdrop-blur-md [transform:rotate(-8deg)]"
            >
              <div className="h-20 rounded-[1rem] border border-cyan-100/10 bg-[linear-gradient(180deg,#0c2f67,#081d42)]" />
            </motion.div>

            <motion.div
              animate={{ transform: ["translateY(0px) rotate(0deg)", "translateY(12px) rotate(-4deg)", "translateY(0px) rotate(0deg)"] }}
              transition={{ duration: 6.8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-[12%] top-[50%] w-24 rounded-[1.6rem] border border-cyan-100/12 bg-[#061731]/70 p-3 shadow-[0_24px_64px_rgba(0,0,0,0.26)] backdrop-blur-md"
            >
              <div className="h-40 rounded-[1.2rem] border border-cyan-100/10 bg-[linear-gradient(180deg,#0e356f,#071a39)]" />
            </motion.div>

            <motion.div
              animate={{ transform: ["translateX(0px) translateY(0px)", "translateX(6px) translateY(-8px)", "translateX(0px) translateY(0px)"] }}
              transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-[15%] top-[18%] rounded-[1.8rem] border border-cyan-100/12 bg-[#061731]/72 p-5 shadow-[0_24px_70px_rgba(0,0,0,0.26)] backdrop-blur-md"
            >
              <div className="grid gap-2">
                {[1,2,3].map((row) => (
                  <div key={row} className="flex gap-2">
                    <span className="h-4 w-8 rounded-full bg-cyan-100/16" />
                    <span className="h-4 w-12 rounded-full bg-cyan-100/10" />
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              animate={{ opacity: [0.7, 1, 0.7], transform: ["translateY(0px)", "translateY(-6px)", "translateY(0px)"] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-1/2 top-1/2 z-20 w-full max-w-3xl -translate-x-1/2 -translate-y-1/2 px-6"
            >
              <motion.div
                style={{ scale: ecosystemCardScale, rotateX: ecosystemCardRotateX, rotateY: ecosystemCardRotateY, transformStyle: "preserve-3d" }}
                className="relative rounded-[2rem] border border-cyan-100/14 bg-[linear-gradient(180deg,rgba(6,23,49,0.78),rgba(4,17,39,0.62))] p-8 text-center shadow-[0_30px_100px_rgba(0,0,0,0.28)] backdrop-blur-xl md:p-10"
              >
                <div className="absolute inset-0 rounded-[2rem] bg-[linear-gradient(135deg,rgba(255,255,255,0.08),transparent_42%,rgba(56,189,248,0.1))]" />
                <div className="pointer-events-none absolute inset-[1px] rounded-[1.95rem] border border-white/8" />

                {([
                  { x: -1, y: -1 },
                  { x: 0, y: -1 },
                  { x: 1, y: -1 },
                  { x: -1, y: 0 },
                  { x: 1, y: 0 },
                  { x: -1, y: 1 },
                  { x: 0, y: 1 },
                  { x: 1, y: 1 },
                ] as ShardDirection[]).map((direction, index) => (
                  <EcosystemShard
                    key={`${direction.x}-${direction.y}`}
                    direction={direction}
                    index={index}
                    shardDistance={shardDistance}
                    shardFade={shardFade}
                  />
                ))}

                <div className="relative z-10 flex flex-col items-center text-center [transform:translateZ(36px)]">
                  <span className="inline-flex rounded-full border border-cyan-100/14 bg-white/8 px-5 py-2 text-sm font-semibold uppercase tracking-[0.34em] text-cyan-200 backdrop-blur-md">
                    {t.ecosystemBadge}
                  </span>
                  <h2 className="mt-6 text-3xl font-bold leading-tight text-white md:text-5xl">
                    {t.ecosystemHeading}
                  </h2>
                  <p className="mt-5 max-w-2xl text-base leading-8 text-white/76 md:text-lg">
                    {t.ecosystemText}
                  </p>
                  <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                    <button className="rounded-full bg-[linear-gradient(135deg,#0ea5e9,#2563eb)] px-7 py-4 font-semibold text-white shadow-[0_20px_50px_rgba(37,99,235,0.32)] transition hover:scale-[1.02]">
                      {t.exploreSolutions}
                    </button>
                    <button className="rounded-full border border-cyan-100/16 bg-white/8 px-7 py-4 font-semibold text-cyan-100 backdrop-blur-md transition hover:bg-white/12">
                      {t.viewPortfolio}
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {[
              { left: '24%', top: '30%', width: '20%', rotate: '12deg', delay: 0 },
              { left: '28%', top: '58%', width: '18%', rotate: '-8deg', delay: 0.5 },
              { left: '52%', top: '24%', width: '14%', rotate: '18deg', delay: 0.8 },
              { left: '58%', top: '62%', width: '16%', rotate: '-14deg', delay: 1.1 },
              { left: '68%', top: '36%', width: '14%', rotate: '10deg', delay: 1.4 },
            ].map((trail, index) => (
              <motion.div
                key={index}
                animate={{ opacity: [0.25, 0.7, 0.25], transform: [`rotate(${trail.rotate}) scaleX(0.9)`, `rotate(${trail.rotate}) scaleX(1.05)`, `rotate(${trail.rotate}) scaleX(0.9)`] }}
                transition={{ duration: 10.2, repeat: Infinity, ease: 'easeInOut', delay: trail.delay }}
                className="absolute h-px bg-[linear-gradient(90deg,rgba(34,211,238,0.0),rgba(34,211,238,0.95),rgba(96,165,250,0.0))]"
                style={{ left: trail.left, top: trail.top, width: trail.width }}
              />
            ))}

            {Array.from({ length: 16 }).map((_, index) => (
              <motion.span
                key={index}
                animate={{ opacity: [0.18, 0.65, 0.18], transform: ["translateY(0px) scale(0.8)", "translateY(-18px) scale(1)", "translateY(0px) scale(0.8)"] }}
                transition={{ duration: 4 + (index % 5) * 0.45, repeat: Infinity, ease: 'easeInOut', delay: index * 0.16 }}
                className="absolute h-1.5 w-1.5 rounded-full bg-cyan-100/70"
                style={{ left: `${8 + (index * 5.2) % 82}%`, top: `${14 + (index * 4.8) % 68}%` }}
              />
            ))}
          </div>
        </div>
      </section>
      <PrimusModules3D />
      <ProductPortfolio3D />
      <IndustriesWeServe3D />

      <ProfessionalServices3D />
      <Clients3DSlider />
      <MissionVision3D />

      <section className="relative overflow-hidden py-16 text-white [perspective:2000px] md:py-24">
        <div className="container relative z-10 mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="inline-flex rounded-full border border-white/15 bg-white/8 px-5 py-2 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200 backdrop-blur-md">
              {t.leadershipBadge}
            </span>
            <h2 className="mt-6 text-4xl font-bold md:text-6xl">{t.leadershipHeading}</h2>
            <p className="mt-5 text-lg text-white/70 md:text-xl">
              {t.leadershipText}
            </p>
          </motion.div>

          <div className="relative mx-auto mt-10 flex max-w-6xl justify-center md:mt-12">
            <div className="relative grid w-full max-w-5xl items-center justify-center gap-8 lg:grid-cols-[minmax(18rem,19rem)_minmax(8rem,12rem)_minmax(18rem,19rem)]">
              {renderLeadershipCard(leadershipTeam[0], 0)}

              <div className="pointer-events-none relative mx-auto flex h-24 w-44 items-center justify-center lg:h-full lg:w-full">
                <motion.div
                  animate={{ opacity: [0.18, 0.48, 0.18], transform: ["scaleX(0.92)", "scaleX(1.06)", "scaleX(0.92)"] }}
                  transition={{ duration: 9.4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute left-1/2 top-1/2 h-14 w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(125,211,252,0.18),transparent_68%)] blur-xl"
                />
                <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-[linear-gradient(90deg,rgba(125,211,252,0.08),rgba(125,211,252,0.85),rgba(125,211,252,0.08))]" />
                <motion.div
                  animate={{ transform: ["translateX(-42%)", "translateX(42%)", "translateX(-42%)"] }}
                  transition={{ duration: 10.2, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute left-1/2 top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-200 shadow-[0_0_22px_rgba(125,211,252,0.8)]"
                />
                <motion.div
                  animate={{ transform: ["translateX(42%)", "translateX(-42%)", "translateX(42%)"] }}
                  transition={{ duration: 10.2, repeat: Infinity, ease: "easeInOut", delay: 0.38 }}
                  className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_20px_rgba(255,255,255,0.82)]"
                />
                <motion.div
                  animate={{ opacity: [0, 1, 0], transform: ["translateX(-64px)", "translateX(64px)"] }}
                  transition={{ duration: 8.8, repeat: Infinity, ease: "linear" }}
                  className="absolute left-1/2 top-[calc(50%-1rem)] -translate-x-1/2 text-[10px] font-bold tracking-[0.32em] text-cyan-200/82"
                >
                  0101
                </motion.div>
                <motion.div
                  animate={{ opacity: [0, 1, 0], transform: ["translateX(64px)", "translateX(-64px)"] }}
                  transition={{ duration: 9, repeat: Infinity, ease: "linear", delay: 0.24 }}
                  className="absolute left-1/2 top-[calc(50%+0.55rem)] -translate-x-1/2 text-[10px] font-bold tracking-[0.32em] text-cyan-100/72"
                >
                  DATA
                </motion.div>
                <motion.div
                  animate={{ opacity: [0.24, 1, 0.24], transform: ["scale(0.88)", "scale(1.12)", "scale(0.88)"] }}
                  transition={{ duration: 2.7, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute left-1/2 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-100/18"
                />
                <motion.div
                  animate={{ transform: ["rotate(0deg)", "rotate(180deg)", "rotate(360deg)"] }}
                  transition={{ duration: 7.5, repeat: Infinity, ease: "linear" }}
                  className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-cyan-100/16"
                />
              </div>

              {renderLeadershipCard(leadershipTeam[1], 1)}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}




































