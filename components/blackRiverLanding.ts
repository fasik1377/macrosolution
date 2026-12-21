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
