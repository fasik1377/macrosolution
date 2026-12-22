import {
  Boxes,
  CalendarCheck,
  Cloud,
  Code2,
  FileStack,
  Globe2,
  RefreshCw,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";

// Content for the "Custom Software Development in Black River" landing page.
// Kept outside the client component so the server page can reuse the FAQs for its JSON-LD.

export const BLACK_RIVER_PATH = "/custom-software-development-black-river";

export const blackRiverSeo = {
  title: "Custom Software Development Company in Black River | Macro Solution",
  description:
    "Looking for a custom software development company in Black River? Macro Solution builds business software, web apps, mobile apps, ERP, POS and automation solutions in Mauritius.",
  serviceDescription:
    "Custom business software, web applications, mobile apps, ERP, POS, HRMS and business automation solutions for businesses in Black River and across Mauritius.",
};

export const heroPoints = ["Business-focused solutions", "Project-based planning", "Mauritius-based team"];

export const trustItems = [
  { value: "18+ Years", label: "Of experience in Mauritius" },
  { value: "Multi-sector", label: "Business technology solutions" },
  { value: "ERP & POS", label: "Business systems" },
  { value: "HRMS & Payroll", label: "Workforce solutions" },
];

export const softwareBenefits = [
  "Bring key business information into one system.",
  "Reduce repetitive manual data entry.",
  "Manage customers, employees, bookings and stock.",
  "Improve visibility with dashboards and reports.",
  "Connect selected tools and business workflows.",
  "Build a platform that can evolve with your needs.",
];

export type LandingService = { icon: LucideIcon; title: string; text: string; href?: string };

export const landingServices: LandingService[] = [
  {
    icon: Code2,
    title: "Custom Business Software",
    text: "Purpose-built business applications, management portals, dashboards, user roles, reports and workflow tools.",
    href: "/services/custom-software-development",
  },
  {
    icon: Globe2,
    title: "Web Application Development",
    text: "Browser-based platforms for customers, employees and business partners, with responsive interfaces and secure access.",
    href: "/services/web-application-development",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    text: "Android and iOS apps for customer services, field teams, bookings, notifications and business workflows.",
    href: "/services/mobile-application-development",
  },
  {
    icon: Boxes,
    title: "ERP Software Development",
    text: "Integrated business processes for inventory, sales, purchasing, employee information and management reporting.",
    href: "/services/enterprise-resource-planning",
  },
  {
    icon: ShoppingCart,
    title: "POS Software Solutions",
    text: "Point-of-sale workflows with sales processing, product records, stock visibility, receipts and transaction reporting.",
    href: "/services/pos",
  },
  {
    icon: CalendarCheck,
    title: "Booking & Reservation Systems",
    text: "Reservation forms, availability management, customer records, booking confirmations and payment workflows.",
  },
  {
    icon: Users,
    title: "HRMS & Payroll Software",
    text: "Employee information, attendance and payroll processes, including our PRIMUS HR and payroll solutions.",
    href: "/services/payroll-hr-software",
  },
  {
    icon: ShoppingBag,
    title: "E-commerce Development",
    text: "Online stores with product catalogues, carts, checkout, payment options, order management and stock workflows.",
  },
  {
    icon: Workflow,
    title: "Integration & Automation",
    text: "Connect your existing platforms and reduce repeated data entry across business systems.",
  },
  {
    icon: RefreshCw,
    title: "Software Maintenance",
    text: "Ongoing updates, bug fixes, performance improvements, backups and enhancements for your application.",
  },
  {
    icon: Cloud,
    title: "Cloud & Infrastructure",
    text: "Technology planning covering cloud platforms, networks, IT infrastructure and security requirements.",
    href: "/services/it-security-hardware-networks",
  },
  {
    icon: FileStack,
    title: "Document Management",
    text: "Organise business documents and information with access controls and processes suited to your organisation.",
    href: "/services/cloud-document-management",
  },
];

export const landingIndustries = [
  { title: "Hospitality & Tourism", text: "Guest reservations, tour bookings, customer records and payment workflows." },
  { title: "Retail & Wholesale", text: "POS, inventory, product records, sales tracking and reporting." },
  { title: "Construction", text: "Project schedules, quotations, job tracking, teams and client records." },
  { title: "Healthcare & Clinics", text: "Appointment scheduling and administrative workflows, subject to privacy requirements." },
  { title: "Transport & Logistics", text: "Job scheduling, fleet information, delivery workflows and operational reports." },
  { title: "Professional Services", text: "Customer portals, service requests, document workflows and business dashboards." },
];

export const partnerChecklist = [
  "Clear requirements and project scope.",
  "Transparent milestones and cost estimates.",
  "Suitable security and access controls.",
  "Testing before deployment.",
  "Documented ownership and handover terms.",
  "Agreed support and maintenance arrangements.",
];

export const processSteps = [
  { title: "Understand Requirements", text: "Discuss your business, users, current tools, operational challenges and desired outcomes." },
  { title: "Plan the Scope", text: "Define functionality, integrations, assumptions, milestones, estimated timeline and quotation." },
  { title: "Design the Experience", text: "Plan application screens and user journeys so the system is practical for its intended users." },
  { title: "Develop in Stages", text: "Build the agreed features and review progress against the approved scope and milestones." },
  { title: "Test and Review", text: "Check key workflows, permissions, usability and agreed requirements before launch." },
  { title: "Deploy and Support", text: "Plan deployment, handover, user guidance and any agreed maintenance or enhancement support." },
];

export const blackRiverFaqs = [
  {
    question: "Which is the best custom software development company in Black River?",
    answer:
      "The right development partner depends on your requirements, relevant experience, project process, communication and support. Macro Solution is a Mauritius-based IT company offering business technology solutions including software, ERP, POS, HRMS, web and mobile platforms. Tell us about your project and we will assess whether we are the right fit.",
  },
  {
    question: "How much does custom software development cost in Black River?",
    answer:
      "Pricing depends on features, complexity, number of users, integrations, security needs and delivery scope. Send us your requirements and we will prepare a project assessment and quotation.",
  },
  {
    question: "How long does custom software development take?",
    answer:
      "A small application may take a few weeks, while a larger platform can take several months. The timeline depends on scope, integrations, review cycles and project priorities. We agree a proposed schedule with you before development begins.",
  },
  {
    question: "Does Macro Solution develop mobile applications?",
    answer:
      "Yes. Mobile apps are part of our services. Contact us to discuss your Android or iOS application requirements, features and delivery scope.",
  },
  {
    question: "Can Macro Solution help with ERP and POS systems?",
    answer:
      "Yes. We provide ERP and POS solutions, including PRIMUS POS. We can review your business processes and recommend the product or customisation options that suit your needs.",
  },
  {
    question: "Can you develop a booking and reservation system?",
    answer:
      "Yes, for hospitality, tourism and appointment-based businesses. Features can include availability, customer records, confirmations and payment workflows, depending on the agreed scope.",
  },
  {
    question: "Can new software connect with our existing business applications?",
    answer:
      "We review your existing applications and third-party systems to determine whether integration is practical. Integration options depend on available APIs, data formats, access permissions and technical limitations.",
  },
  {
    question: "Does Macro Solution provide software maintenance?",
    answer:
      "Yes. Support arrangements, response times, updates and enhancements are agreed for each project and documented in the project agreement.",
  },
  {
    question: "Does Macro Solution serve businesses outside Black River?",
    answer:
      "Yes. We are based in Mauritius and support businesses across the island and in multiple sectors. Contact us to confirm availability for your location and project.",
  },
  {
    question: "How can I request a software development quotation?",
    answer:
      "Use the enquiry form on this page or contact us by email or phone. A short description of your business, the features you need and your intended users is a helpful starting point.",
  },
];

// ---------------------------------------------------------------------------
// French content (served under /fr). Same shape and order as the English exports above;
// icons and links of the services are taken from the English list.

const heroPointsFr = ["Des solutions pensées pour votre activité", "Une planification par projet", "Une équipe basée à Maurice"];

const trustItemsFr = [
  { value: "18+ ans", label: "D'expérience à Maurice" },
  { value: "Multisectoriel", label: "Solutions technologiques pour entreprises" },
  { value: "ERP & POS", label: "Systèmes de gestion" },
  { value: "HRMS & paie", label: "Solutions RH" },
];

const softwareBenefitsFr = [
  "Centraliser les informations clés de votre entreprise dans un seul système.",
  "Réduire les saisies manuelles répétitives.",
  "Gérer clients, employés, réservations et stocks.",
  "Gagner en visibilité grâce aux tableaux de bord et aux rapports.",
  "Connecter certains outils et processus métier.",
  "Disposer d'une plateforme qui évolue avec vos besoins.",
];

const landingServicesTextFr = [
  {
    title: "Logiciels de gestion sur mesure",
    text: "Applications métier dédiées, portails de gestion, tableaux de bord, rôles utilisateurs, rapports et outils de workflow.",
  },
  {
    title: "Développement d'applications web",
    text: "Plateformes accessibles depuis le navigateur pour vos clients, employés et partenaires, avec des interfaces adaptatives et un accès sécurisé.",
  },
  {
    title: "Développement d'applications mobiles",
    text: "Applications Android et iOS pour le service client, les équipes terrain, les réservations, les notifications et les processus métier.",
  },
  {
    title: "Développement ERP",
    text: "Processus intégrés pour les stocks, les ventes, les achats, les données du personnel et le reporting de gestion.",
  },
  {
    title: "Solutions de point de vente (POS)",
    text: "Encaissement, fiches produits, suivi des stocks, tickets de caisse et rapports de transactions.",
  },
  {
    title: "Systèmes de réservation",
    text: "Formulaires de réservation, gestion des disponibilités, fichiers clients, confirmations de réservation et paiements.",
  },
  {
    title: "Logiciels RH et de paie",
    text: "Données des employés, présences et paie, y compris nos solutions RH et paie PRIMUS.",
  },
  {
    title: "Développement e-commerce",
    text: "Boutiques en ligne avec catalogue, panier, paiement, options de règlement, gestion des commandes et des stocks.",
  },
  {
    title: "Intégration et automatisation",
    text: "Connectez vos plateformes existantes et réduisez les doubles saisies entre vos systèmes.",
  },
  {
    title: "Maintenance logicielle",
    text: "Mises à jour, corrections de bugs, améliorations des performances, sauvegardes et évolutions de votre application.",
  },
  {
    title: "Cloud et infrastructure",
    text: "Planification technologique couvrant le cloud, les réseaux, l'infrastructure informatique et la sécurité.",
  },
  {
    title: "Gestion documentaire",
    text: "Organisez vos documents et informations avec des contrôles d'accès et des processus adaptés à votre organisation.",
  },
];

const landingServicesFr: LandingService[] = landingServices.map((service, index) => ({
  ...service,
  ...landingServicesTextFr[index],
}));

const landingIndustriesFr = [
  { title: "Hôtellerie et tourisme", text: "Réservations clients, excursions, fichiers clients et paiements." },
  { title: "Commerce de détail et de gros", text: "POS, stocks, fiches produits, suivi des ventes et rapports." },
  { title: "Construction", text: "Planning de chantier, devis, suivi des travaux, équipes et fichiers clients." },
  { title: "Santé et cliniques", text: "Prise de rendez-vous et tâches administratives, dans le respect des exigences de confidentialité." },
  { title: "Transport et logistique", text: "Planification des missions, données de flotte, livraisons et rapports d'exploitation." },
  { title: "Services professionnels", text: "Portails clients, demandes de service, circuits documentaires et tableaux de bord." },
];

const partnerChecklistFr = [
  "Des besoins et un périmètre de projet clairs.",
  "Des étapes et des estimations de coûts transparentes.",
  "Des contrôles de sécurité et d'accès adaptés.",
  "Des tests avant la mise en production.",
  "Des conditions de propriété et de transfert documentées.",
  "Un support et une maintenance convenus à l'avance.",
];

const processStepsFr = [
  { title: "Comprendre vos besoins", text: "Échanger sur votre activité, vos utilisateurs, vos outils actuels, vos difficultés et les résultats attendus." },
  { title: "Définir le périmètre", text: "Préciser les fonctionnalités, les intégrations, les hypothèses, les étapes, le calendrier estimé et le devis." },
  { title: "Concevoir l'expérience", text: "Prévoir les écrans et les parcours utilisateurs pour que le système soit pratique pour ses utilisateurs." },
  { title: "Développer par étapes", text: "Réaliser les fonctionnalités convenues et suivre l'avancement par rapport au périmètre et aux étapes validés." },
  { title: "Tester et valider", text: "Vérifier les processus clés, les droits d'accès, l'ergonomie et les exigences convenues avant le lancement." },
  { title: "Déployer et accompagner", text: "Organiser la mise en production, le transfert, la prise en main et la maintenance ou les évolutions convenues." },
];

const blackRiverFaqsFr = [
  {
    question: "Quelle est la meilleure société de développement de logiciels sur mesure à Rivière Noire ?",
    answer:
      "Le bon partenaire dépend de vos besoins, de son expérience, de sa méthode de travail, de sa communication et de son support. Macro Solution est une société informatique basée à Maurice qui propose des solutions technologiques pour entreprises : logiciels, ERP, POS, HRMS, plateformes web et mobiles. Présentez-nous votre projet et nous verrons ensemble si nous sommes le bon choix.",
  },
  {
    question: "Combien coûte le développement d'un logiciel sur mesure à Rivière Noire ?",
    answer:
      "Le prix dépend des fonctionnalités, de la complexité, du nombre d'utilisateurs, des intégrations, des exigences de sécurité et du périmètre. Envoyez-nous vos besoins et nous préparerons une analyse du projet et un devis.",
  },
  {
    question: "Combien de temps prend le développement d'un logiciel sur mesure ?",
    answer:
      "Une petite application peut prendre quelques semaines, une plateforme plus importante plusieurs mois. Le délai dépend du périmètre, des intégrations, des cycles de validation et de vos priorités. Nous convenons avec vous d'un calendrier avant le début du développement.",
  },
  {
    question: "Macro Solution développe-t-elle des applications mobiles ?",
    answer:
      "Oui. Les applications mobiles font partie de nos services. Contactez-nous pour parler de votre application Android ou iOS, de ses fonctionnalités et de son périmètre.",
  },
  {
    question: "Macro Solution peut-elle vous accompagner sur des systèmes ERP et POS ?",
    answer:
      "Oui. Nous proposons des solutions ERP et POS, dont PRIMUS POS. Nous pouvons analyser vos processus et vous recommander le produit ou les personnalisations adaptés à vos besoins.",
  },
  {
    question: "Pouvez-vous développer un système de réservation ?",
    answer:
      "Oui, pour l'hôtellerie, le tourisme et les activités sur rendez-vous. Selon le périmètre convenu, il peut inclure la gestion des disponibilités, les fichiers clients, les confirmations et les paiements.",
  },
  {
    question: "Un nouveau logiciel peut-il se connecter à nos applications existantes ?",
    answer:
      "Nous étudions vos applications existantes et les systèmes tiers pour déterminer si une intégration est réalisable. Les possibilités dépendent des API disponibles, des formats de données, des droits d'accès et des contraintes techniques.",
  },
  {
    question: "Macro Solution assure-t-elle la maintenance des logiciels ?",
    answer:
      "Oui. Les modalités de support, les délais de réponse, les mises à jour et les évolutions sont définis pour chaque projet et précisés dans le contrat.",
  },
  {
    question: "Macro Solution travaille-t-elle avec des entreprises en dehors de Rivière Noire ?",
    answer:
      "Oui. Nous sommes basés à Maurice et accompagnons des entreprises de toute l'île, dans de nombreux secteurs. Contactez-nous pour confirmer nos disponibilités pour votre région et votre projet.",
  },
  {
    question: "Comment demander un devis pour le développement d'un logiciel ?",
    answer:
      "Utilisez le formulaire de cette page ou contactez-nous par e-mail ou par téléphone. Une brève description de votre activité, des fonctionnalités souhaitées et des futurs utilisateurs est un bon point de départ.",
  },
];

const blackRiverContent = {
  en: {
    heroPoints,
    trustItems,
    softwareBenefits,
    landingServices,
    landingIndustries,
    partnerChecklist,
    processSteps,
    blackRiverFaqs,
  },
  fr: {
    heroPoints: heroPointsFr,
    trustItems: trustItemsFr,
    softwareBenefits: softwareBenefitsFr,
    landingServices: landingServicesFr,
    landingIndustries: landingIndustriesFr,
    partnerChecklist: partnerChecklistFr,
    processSteps: processStepsFr,
    blackRiverFaqs: blackRiverFaqsFr,
  },
};

/** Black River landing page content in the given language (same keys as the English exports). */
export function getBlackRiverContent(lang: "en" | "fr") {
  return blackRiverContent[lang];
}
