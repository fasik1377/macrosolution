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
