import { services } from "@/components/companyProfile";

export type ServiceDetail = {
  /** Short line shown under the title in the hero. */
  headline: string;
  /** Longer introduction paragraphs. */
  overview: string[];
  /** Key features / modules included in the service. */
  features: { title: string; text: string }[];
  /** Business benefits. */
  benefits: string[];
  /** Who the service is a good fit for. */
  idealFor: string[];
  /** SEO description for the detail page. */
  seoDescription: string;
};

export const serviceDetails: Record<string, ServiceDetail> = {
  "enterprise-resource-planning": {
    headline: "One connected system for finance, stock, sales, purchasing, and operations.",
    overview: [
      "Our Enterprise Resource Planning (ERP) solutions bring the core parts of your business into one place. Instead of juggling separate spreadsheets and disconnected tools, your teams work from the same accurate, up-to-date information.",
      "We tailor each ERP implementation to your sector, your workflows, and the way your people actually work, then support you through setup, training, and day-to-day use.",
    ],
    features: [
      { title: "Finance & Accounting", text: "Track income, expenses, invoices, and payments with clear financial reporting." },
      { title: "Inventory & Stock", text: "Monitor stock levels, movements, and valuations across locations in real time." },
      { title: "Sales Management", text: "Manage quotations, orders, invoicing, and customer records from one workflow." },
      { title: "Purchasing", text: "Handle suppliers, purchase orders, and receiving with full traceability." },
      { title: "Operations Visibility", text: "Dashboards and reports that give management a clear view of performance." },
      { title: "Custom Modules", text: "Extend the system with features shaped around your specific business processes." },
    ],
    benefits: [
      "Less duplicate data entry and fewer manual errors",
      "Faster, better-informed decisions from reliable data",
      "Stronger control over stock, costs, and cash flow",
      "A platform that grows with your organization",
    ],
    idealFor: ["Trading & distribution companies", "Manufacturers", "Retail and wholesale businesses", "Growing SMEs moving beyond spreadsheets"],
    seoDescription:
      "ERP software in Mauritius by Macro Solution: connected finance, inventory, sales, purchasing, and operations in one customizable system.",
  },
  pos: {
    headline: "Easy-to-use, highly customizable point-of-sale software for retail.",
    overview: [
      "Our POS software is built for small and medium-sized businesses, from a single outlet to multi-store retail operations. It is simple for cashiers to learn and powerful enough for managers who need control over sales and stock.",
      "We adapt the system to your products, pricing, and store setup, and we also offer specialized versions such as Optical POS for optical retail stores.",
    ],
    features: [
      { title: "Fast Checkout", text: "A clean, intuitive sales screen that keeps queues moving." },
      { title: "Inventory Control", text: "Stock updates automatically with every sale, return, and delivery." },
      { title: "Multi-Store Support", text: "Manage several outlets with centralized products, prices, and reports." },
      { title: "Customer Management", text: "Keep customer records and purchase history to serve clients better." },
      { title: "Invoicing & Receipts", text: "Generate professional invoices and receipts in seconds." },
      { title: "Sales Reports", text: "Daily, weekly, and monthly reports on sales, products, and staff performance." },
    ],
    benefits: [
      "Quicker service at the counter",
      "Accurate stock with less shrinkage",
      "Clear visibility across one or many stores",
      "Customizable to your retail format",
    ],
    idealFor: ["Single-store retailers", "Multi-store retail chains", "Optical stores", "Shops, boutiques, and outlets"],
    seoDescription:
      "Customizable POS software in Mauritius for single and multi-store retailers: fast checkout, inventory, customers, invoicing, and sales reports.",
  },
  "payroll-hr-software": {
    headline: "Automated payroll and HR management built for Mauritian compliance.",
    overview: [
      "Our Payroll & HR software automates the calculations and paperwork that take up valuable time every month. It handles PAYE, CSG, and NSF contributions, produces customized payslips, and keeps employee information organized.",
      "Combined with leave, time, and attendance management, including biometric attendance devices, it gives HR teams a complete and reliable picture of their workforce.",
    ],
    features: [
      { title: "Payroll Processing", text: "Accurate salary calculations with allowances, deductions, and overtime." },
      { title: "Statutory Contributions", text: "Built-in handling of PAYE, CSG, and NSF." },
      { title: "Customized Payslips", text: "Payslips formatted to your company's requirements." },
      { title: "Leave Management", text: "Track leave requests, balances, and approvals." },
      { title: "Time & Attendance", text: "Record attendance, including integration with biometric fingerprint devices." },
      { title: "Employee Records & Reports", text: "Centralized employee data with payroll and HR reports." },
    ],
    benefits: [
      "Less time spent on monthly payroll",
      "Fewer calculation errors",
      "Easier statutory reporting",
      "Organized, accessible employee information",
    ],
    idealFor: ["SMEs with growing teams", "HR and finance departments", "Companies tracking shifts and attendance", "Organizations replacing manual payroll"],
    seoDescription:
      "Payroll and HR software in Mauritius: PAYE, CSG, NSF, customized payslips, leave, time and attendance, and employee management.",
  },
  "mobile-application-development": {
    headline: "Cost-effective mobile apps for iOS, Android, and Windows.",
    overview: [
      "We design and build mobile applications that help your teams, customers, and field users work from anywhere. Whether you need a customer-facing app or an internal tool, we focus on usability, performance, and value for money.",
      "From the first idea to launch and ongoing support, we work closely with you to deliver an app that fits your business goals.",
    ],
    features: [
      { title: "Cross-Platform Apps", text: "Apps for iOS, Android, and Windows devices." },
      { title: "User-Centered Design", text: "Clean, intuitive interfaces that users enjoy." },
      { title: "Field & Team Apps", text: "Tools for staff on the move: data capture, orders, and tasks." },
      { title: "Customer Apps", text: "Engage your customers with bookings, orders, and services in their pocket." },
      { title: "System Integration", text: "Connect your app to existing ERP, POS, or web systems." },
      { title: "Support & Updates", text: "Maintenance and improvements after launch." },
    ],
    benefits: [
      "Reach customers on the devices they use every day",
      "Empower field teams with real-time information",
      "Affordable development without compromising quality",
      "Apps that integrate with your existing systems",
    ],
    idealFor: ["Businesses with field staff", "Service companies serving customers on the go", "Startups launching new products", "Organizations digitizing paper processes"],
    seoDescription:
      "Mobile application development in Mauritius: cost-effective iOS, Android, and Windows apps for customers, teams, and field users.",
  },
  "web-application-development": {
    headline: "Fast, maintainable web platforms for portals, dashboards, and digital services.",
    overview: [
      "We build web applications that run in any browser and scale with your organization: customer portals, management dashboards, e-commerce stores, internal systems, and online service platforms.",
      "Our focus is on speed, security, and maintainability, so your platform stays easy to update and support long after launch.",
    ],
    features: [
      { title: "Business Portals", text: "Secure portals for customers, suppliers, or staff." },
      { title: "Dashboards", text: "Live dashboards that turn data into clear insights." },
      { title: "E-Commerce", text: "Online stores with catalogs, carts, and order management." },
      { title: "Internal Systems", text: "Web-based tools that streamline everyday operations." },
      { title: "Responsive Design", text: "Works smoothly on desktops, tablets, and phones." },
      { title: "Integrations", text: "Connect with your existing software, databases, and services." },
    ],
    benefits: [
      "Access from anywhere, no installation needed",
      "Fast, modern user experiences",
      "Easier maintenance and updates",
      "Scalable as your business grows",
    ],
    idealFor: ["Companies offering online services", "Retailers selling online", "Teams needing shared internal tools", "Organizations modernizing legacy systems"],
    seoDescription:
      "Web application development in Mauritius: portals, dashboards, e-commerce, and internal systems that are fast, secure, and maintainable.",
  },
  "custom-software-development": {
    headline: "Tailor-made business systems built around your workflows.",
    overview: [
      "When off-the-shelf software does not fit, we build it for you. Our custom software development service creates systems shaped around your workflows, your users, and the operational edge cases that make your business unique.",
      "We start with discovery sessions to understand your goals, then design, build, test, and implement a solution with training and support focused on real adoption.",
    ],
    features: [
      { title: "Discovery & Analysis", text: "We map your processes, users, and technical priorities." },
      { title: "Solution Design", text: "Architecture and features planned around your budget and goals." },
      { title: "Development", text: "Quality-controlled development with regular progress updates." },
      { title: "Testing", text: "Thorough testing to make sure the system works as expected." },
      { title: "Implementation & Training", text: "Smooth rollout with training for your team." },
      { title: "Ongoing Support", text: "Maintenance, improvements, and new features over time." },
    ],
    benefits: [
      "Software that fits your exact processes",
      "Automation of repetitive manual work",
      "Competitive advantage from unique capabilities",
      "Full ownership of a solution built for you",
    ],
    idealFor: ["Businesses with unique processes", "Organizations outgrowing generic software", "Companies automating manual work", "Teams needing specialized tools"],
    seoDescription:
      "Custom software development in Mauritius: tailor-made business systems designed around your workflows, users, and goals.",
  },
  "cloud-document-management": {
    headline: "Affordable cloud, hosting, backup, and document management for every organization size.",
    overview: [
      "We help organizations move to the cloud and get control of their documents. Our services cover cloud hosting, backup, licensing, implementation, and support, with packages designed for small, medium, and large organizations.",
      "Our Document Management System solutions replace paper and scattered files with a secure, searchable, and well-organized digital repository.",
    ],
    features: [
      { title: "Cloud Hosting", text: "Reliable hosting for your applications and data." },
      { title: "Backup & Recovery", text: "Regular backups that protect your business from data loss." },
      { title: "Document Management", text: "Store, organize, search, and share documents securely." },
      { title: "Licensing", text: "Affordable licensing packages for organizations of every size." },
      { title: "Implementation", text: "Setup, migration, and configuration handled by our team." },
      { title: "Support", text: "Ongoing assistance to keep everything running smoothly." },
    ],
    benefits: [
      "Access files and systems securely from anywhere",
      "Reduced paper and storage costs",
      "Protection against data loss",
      "Faster retrieval of documents",
    ],
    idealFor: ["Document-heavy organizations", "Companies moving away from paper", "Businesses needing reliable backups", "Small, medium, and large organizations"],
    seoDescription:
      "Cloud and document management services in Mauritius: hosting, backup, licensing, implementation, and Document Management System support.",
  },
  "it-security-hardware-networks": {
    headline: "End-to-end data protection, infrastructure security, hardware, and networks.",
    overview: [
      "We protect your data and keep your infrastructure running. Our IT security services cover data protection, infrastructure security, and compliance, while our hardware and network solutions provide the equipment and connectivity your business depends on.",
      "From supplying devices to designing and securing networks, we give you one technology partner for your IT foundation.",
    ],
    features: [
      { title: "Data Protection", text: "Safeguards that keep sensitive business information secure." },
      { title: "Infrastructure Security", text: "Protection for servers, systems, and endpoints." },
      { title: "Compliance", text: "Support in meeting security and data protection requirements." },
      { title: "Hardware Supply", text: "Computers, servers, peripherals, and biometric devices." },
      { title: "Network Solutions", text: "Design, setup, and maintenance of reliable networks." },
      { title: "Technical Support", text: "Assistance to resolve issues and keep systems healthy." },
    ],
    benefits: [
      "Reduced risk of data breaches and downtime",
      "Reliable, well-maintained infrastructure",
      "One partner for software, hardware, and networks",
      "Peace of mind for management and staff",
    ],
    idealFor: ["Businesses handling sensitive data", "Offices setting up or upgrading networks", "Organizations needing hardware supply", "Companies strengthening IT security"],
    seoDescription:
      "IT security, hardware, and network solutions in Mauritius: data protection, infrastructure security, compliance, hardware supply, and networking.",
  },
};

export function getService(slug: string) {
  const service = services.find((item) => item.slug === slug);
  const detail = serviceDetails[slug];
  if (!service || !detail) return undefined;
  return { ...service, ...detail };
}
