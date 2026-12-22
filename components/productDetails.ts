import { Boxes, ShoppingCart, Users, type LucideIcon } from "lucide-react";

export type ProductDetail = {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  features: string[];
  highlights: string[];
  icon: LucideIcon;
  /** Tailwind gradient classes for the product's accent colour. */
  accent: string;
  mock: "payslip" | "checkout" | "stock";
};

// Feature wording comes from the PRIMUS module and payroll lists already published on the site.
export const productDetails: ProductDetail[] = [
  {
    id: "primus-hrms",
    name: "Primus HRMS Mauritius",
    shortName: "Primus HRMS",
    tagline: "HR and payroll, automated for Mauritius.",
    description:
      "A complete HR and payroll system that handles statutory calculations, payslips, leave, attendance, and employee records, so your HR team spends less time on paperwork and more time on people.",
    features: [
      "Payroll with PAYE, CSG, NSF and PRGF handled automatically",
      "Customisable payslips and bank transfer statements",
      "Leave, claims and overtime with multi-level approvals",
      "Time and attendance with biometric device integration",
      "Employee self-service portal for payslips and requests",
      "Dashboards, statutory reports, and audit logs",
    ],
    highlights: ["Payroll", "Leave & Claims", "Self-Service", "Statutory Reports"],
    icon: Users,
    accent: "from-[#0b5ed7] to-[#22d3ee]",
    mock: "payslip",
  },
  {
    id: "primus-pos",
    name: "Primus POS Mauritius",
    shortName: "Primus POS",
    tagline: "Fast, flexible point of sale for every outlet.",
    description:
      "An easy-to-use, highly customizable point-of-sale system for small and medium-sized businesses, from a single outlet to multi-store retail operations.",
    features: [
      "Quick, intuitive checkout that keeps queues moving",
      "Single-store and multi-store support",
      "Stock updated automatically with every sale",
      "Customer records and purchase history",
      "Professional invoices and receipts",
      "Daily, weekly and monthly sales reports",
    ],
    highlights: ["Checkout", "Multi-Store", "Customers", "Sales Reports"],
    icon: ShoppingCart,
    accent: "from-[#7c3aed] to-[#4d9fff]",
    mock: "checkout",
  },
  {
    id: "primus-stock",
    name: "Primus Stock & Inventory",
    shortName: "Primus Stock",
    tagline: "Know exactly what you have, and where it is.",
    description:
      "Stock and inventory management that gives you a real-time view of stock levels, movements, purchases, and valuations, so you can buy smarter and avoid running out.",
    features: [
      "Real-time stock levels across locations",
      "Stock movements and transfers",
      "Purchases and supplier records",
      "Stock valuation",
      "Clear stock reports for better decisions",
    ],
    highlights: ["Stock Levels", "Movements", "Purchasing", "Valuation"],
    icon: Boxes,
    accent: "from-[#059669] to-[#22d3ee]",
    mock: "stock",
  },
];

// French versions. Same order, ids, icons and accents as the English data above.
const productTextFr: Pick<ProductDetail, "tagline" | "description" | "features" | "highlights">[] = [
  {
    tagline: "La RH et la paie, automatisées pour Maurice.",
    description:
      "Un système complet de RH et de paie qui gère les calculs réglementaires, les bulletins de paie, les congés, les présences et les dossiers du personnel, pour que votre équipe RH passe moins de temps sur l'administratif et plus de temps avec les collaborateurs.",
    features: [
      "Paie avec calcul automatique de la PAYE, de la CSG, du NSF et du PRGF",
      "Bulletins de paie et ordres de virement bancaire personnalisables",
      "Congés, notes de frais et heures supplémentaires avec validation à plusieurs niveaux",
      "Temps et présences avec intégration des pointeuses biométriques",
      "Portail libre-service pour les bulletins de paie et les demandes des employés",
      "Tableaux de bord, rapports réglementaires et journaux d'audit",
    ],
    highlights: ["Paie", "Congés et frais", "Libre-service", "Rapports légaux"],
  },
  {
    tagline: "Un point de vente rapide et flexible pour chaque magasin.",
    description:
      "Un système de point de vente simple et hautement personnalisable pour les petites et moyennes entreprises, du magasin unique au réseau de plusieurs points de vente.",
    features: [
      "Un encaissement rapide et intuitif qui fait avancer les files d'attente",
      "Gestion d'un ou de plusieurs magasins",
      "Stock mis à jour automatiquement à chaque vente",
      "Fiches clients et historique d'achats",
      "Factures et reçus professionnels",
      "Rapports de ventes quotidiens, hebdomadaires et mensuels",
    ],
    highlights: ["Encaissement", "Multi-magasins", "Clients", "Rapports de ventes"],
  },
  {
    tagline: "Sachez exactement ce que vous avez, et où.",
    description:
      "Une gestion du stock et de l'inventaire qui vous donne une vue en temps réel des niveaux de stock, des mouvements, des achats et de la valorisation, pour mieux acheter et éviter les ruptures.",
    features: [
      "Niveaux de stock en temps réel sur tous vos sites",
      "Mouvements et transferts de stock",
      "Achats et fiches fournisseurs",
      "Valorisation du stock",
      "Des rapports de stock clairs pour mieux décider",
    ],
    highlights: ["Niveaux de stock", "Mouvements", "Achats", "Valorisation"],
  },
];

export const productDetailsFr: ProductDetail[] = productDetails.map((product, index) => ({ ...product, ...productTextFr[index] }));

/** The PRIMUS product list in the given language. */
export function getProductDetails(lang: "en" | "fr"): ProductDetail[] {
  return lang === "fr" ? productDetailsFr : productDetails;
}
