import { getCompanyProfile } from "@/components/companyProfile";
import type { Lang } from "@/components/i18nPaths";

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
      "We adapt the system to your products, pricing, and store setup, so it fits the way your business sells.",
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
    idealFor: ["Single-store retailers", "Multi-store retail chains", "Small and medium-sized businesses", "Shops, boutiques, and outlets"],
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

// French versions. Same slugs and structure as the English data above.
export const serviceDetailsFr: Record<string, ServiceDetail> = {
  "enterprise-resource-planning": {
    headline: "Un système unique et connecté pour la finance, le stock, les ventes, les achats et les opérations.",
    overview: [
      "Nos solutions de progiciel de gestion intégré (ERP) réunissent les fonctions essentielles de votre entreprise en un seul endroit. Fini les tableurs éparpillés et les outils déconnectés : vos équipes travaillent à partir des mêmes informations, fiables et à jour.",
      "Nous adaptons chaque mise en place d'ERP à votre secteur, à vos processus et à la façon dont vos équipes travaillent réellement, puis nous vous accompagnons pour l'installation, la formation et l'utilisation au quotidien.",
    ],
    features: [
      { title: "Finance et comptabilité", text: "Suivez les recettes, les dépenses, les factures et les paiements avec des rapports financiers clairs." },
      { title: "Inventaire et stock", text: "Suivez en temps réel les niveaux, les mouvements et la valorisation du stock sur tous vos sites." },
      { title: "Gestion des ventes", text: "Gérez devis, commandes, facturation et fiches clients dans un même flux de travail." },
      { title: "Achats", text: "Gérez fournisseurs, bons de commande et réceptions avec une traçabilité complète." },
      { title: "Visibilité sur les opérations", text: "Des tableaux de bord et des rapports qui donnent à la direction une vision claire des performances." },
      { title: "Modules sur mesure", text: "Enrichissez le système de fonctionnalités conçues pour vos processus métier spécifiques." },
    ],
    benefits: [
      "Moins de doubles saisies et d'erreurs manuelles",
      "Des décisions plus rapides, fondées sur des données fiables",
      "Un meilleur contrôle du stock, des coûts et de la trésorerie",
      "Une plateforme qui évolue avec votre organisation",
    ],
    idealFor: ["Sociétés de négoce et de distribution", "Industriels", "Commerces de détail et de gros", "PME en croissance qui dépassent les tableurs"],
    seoDescription:
      "Logiciel ERP à Maurice par Macro Solution : finance, inventaire, ventes, achats et opérations réunis dans un système unique et personnalisable.",
  },
  pos: {
    headline: "Un logiciel de point de vente simple et hautement personnalisable pour le commerce de détail.",
    overview: [
      "Notre logiciel de point de vente est conçu pour les petites et moyennes entreprises, du magasin unique au réseau de plusieurs points de vente. Il est facile à prendre en main pour les caissiers et suffisamment complet pour les responsables qui veulent garder le contrôle des ventes et du stock.",
      "Nous adaptons le système à vos produits, à vos prix et à l'organisation de votre magasin, pour qu'il corresponde à votre façon de vendre.",
    ],
    features: [
      { title: "Encaissement rapide", text: "Un écran de vente clair et intuitif qui fait avancer les files d'attente." },
      { title: "Gestion du stock", text: "Le stock se met à jour automatiquement à chaque vente, retour et livraison." },
      { title: "Multi-magasins", text: "Gérez plusieurs points de vente avec des produits, des prix et des rapports centralisés." },
      { title: "Gestion des clients", text: "Conservez les fiches clients et l'historique d'achats pour mieux servir votre clientèle." },
      { title: "Factures et reçus", text: "Générez des factures et des reçus professionnels en quelques secondes." },
      { title: "Rapports de ventes", text: "Rapports quotidiens, hebdomadaires et mensuels sur les ventes, les produits et les performances du personnel." },
    ],
    benefits: [
      "Un service plus rapide en caisse",
      "Un stock exact et moins de démarque",
      "Une vision claire d'un ou de plusieurs magasins",
      "Personnalisable selon votre format de vente",
    ],
    idealFor: ["Commerçants avec un seul magasin", "Chaînes de magasins", "Petites et moyennes entreprises", "Boutiques et points de vente"],
    seoDescription:
      "Logiciel de point de vente (POS) personnalisable à Maurice pour un ou plusieurs magasins : encaissement rapide, stock, clients, facturation et rapports de ventes.",
  },
  "payroll-hr-software": {
    headline: "Paie et gestion RH automatisées, conformes à la réglementation mauricienne.",
    overview: [
      "Notre logiciel de paie et RH automatise les calculs et les formalités qui prennent un temps précieux chaque mois. Il gère les cotisations PAYE, CSG et NSF, produit des bulletins de paie personnalisés et organise les informations sur vos employés.",
      "Associé à la gestion des congés, du temps et des présences, y compris avec des pointeuses biométriques, il offre aux équipes RH une vision complète et fiable de leur personnel.",
    ],
    features: [
      { title: "Traitement de la paie", text: "Calcul exact des salaires avec indemnités, retenues et heures supplémentaires." },
      { title: "Cotisations obligatoires", text: "Gestion intégrée de la PAYE, de la CSG et du NSF." },
      { title: "Bulletins de paie personnalisés", text: "Des bulletins de paie mis en forme selon les exigences de votre entreprise." },
      { title: "Gestion des congés", text: "Suivez les demandes, les soldes et les validations de congés." },
      { title: "Temps et présences", text: "Enregistrez les présences, avec intégration des pointeuses biométriques à empreinte digitale." },
      { title: "Dossiers et rapports du personnel", text: "Données des employés centralisées, avec rapports de paie et RH." },
    ],
    benefits: [
      "Moins de temps consacré à la paie chaque mois",
      "Moins d'erreurs de calcul",
      "Des déclarations obligatoires simplifiées",
      "Des informations sur le personnel organisées et accessibles",
    ],
    idealFor: ["PME dont les équipes s'agrandissent", "Services RH et finance", "Entreprises qui suivent les horaires et les présences", "Organisations qui abandonnent la paie manuelle"],
    seoDescription:
      "Logiciel de paie et RH à Maurice : PAYE, CSG, NSF, bulletins de paie personnalisés, congés, temps de présence et gestion du personnel.",
  },
  "mobile-application-development": {
    headline: "Des applications mobiles rentables pour iOS, Android et Windows.",
    overview: [
      "Nous concevons et développons des applications mobiles qui permettent à vos équipes, à vos clients et à vos collaborateurs sur le terrain de travailler de n'importe où. Application destinée à vos clients ou outil interne, nous privilégions la facilité d'utilisation, la performance et le bon rapport qualité-prix.",
      "De la première idée au lancement, puis dans le suivi, nous travaillons à vos côtés pour livrer une application alignée sur vos objectifs.",
    ],
    features: [
      { title: "Applications multiplateformes", text: "Des applications pour appareils iOS, Android et Windows." },
      { title: "Conception centrée utilisateur", text: "Des interfaces claires et intuitives, agréables à utiliser." },
      { title: "Applications terrain et équipes", text: "Des outils pour le personnel en déplacement : saisie de données, commandes et tâches." },
      { title: "Applications clients", text: "Offrez à vos clients réservations, commandes et services directement sur leur téléphone." },
      { title: "Intégration aux systèmes", text: "Connectez votre application à vos systèmes ERP, POS ou web existants." },
      { title: "Support et mises à jour", text: "Maintenance et améliorations après le lancement." },
    ],
    benefits: [
      "Touchez vos clients sur les appareils qu'ils utilisent tous les jours",
      "Donnez aux équipes terrain des informations en temps réel",
      "Un développement abordable, sans compromis sur la qualité",
      "Des applications qui s'intègrent à vos systèmes existants",
    ],
    idealFor: ["Entreprises avec du personnel sur le terrain", "Sociétés de services aux clients mobiles", "Startups qui lancent de nouveaux produits", "Organisations qui dématérialisent leurs processus papier"],
    seoDescription:
      "Développement d'applications mobiles à Maurice : des applications iOS, Android et Windows rentables pour vos clients, vos équipes et le terrain.",
  },
  "web-application-development": {
    headline: "Des plateformes web rapides et faciles à maintenir : portails, tableaux de bord et services en ligne.",
    overview: [
      "Nous développons des applications web accessibles depuis n'importe quel navigateur et qui évoluent avec votre organisation : portails clients, tableaux de bord de gestion, boutiques en ligne, systèmes internes et plateformes de services en ligne.",
      "Nous mettons l'accent sur la rapidité, la sécurité et la maintenabilité, pour que votre plateforme reste facile à faire évoluer et à maintenir longtemps après son lancement.",
    ],
    features: [
      { title: "Portails d'entreprise", text: "Des portails sécurisés pour vos clients, fournisseurs ou employés." },
      { title: "Tableaux de bord", text: "Des tableaux de bord en temps réel qui transforment les données en informations claires." },
      { title: "E-commerce", text: "Des boutiques en ligne avec catalogue, panier et gestion des commandes." },
      { title: "Systèmes internes", text: "Des outils web qui simplifient les opérations quotidiennes." },
      { title: "Design adaptatif", text: "Fonctionne parfaitement sur ordinateur, tablette et téléphone." },
      { title: "Intégrations", text: "Connexion à vos logiciels, bases de données et services existants." },
    ],
    benefits: [
      "Accessible de partout, sans installation",
      "Une expérience utilisateur rapide et moderne",
      "Une maintenance et des mises à jour simplifiées",
      "Évolutif au rythme de votre croissance",
    ],
    idealFor: ["Entreprises proposant des services en ligne", "Commerçants qui vendent en ligne", "Équipes ayant besoin d'outils internes partagés", "Organisations qui modernisent d'anciens systèmes"],
    seoDescription:
      "Développement d'applications web à Maurice : portails, tableaux de bord, e-commerce et systèmes internes rapides, sécurisés et faciles à maintenir.",
  },
  "custom-software-development": {
    headline: "Des systèmes de gestion sur mesure, construits autour de vos processus.",
    overview: [
      "Quand les logiciels standard ne conviennent pas, nous le développons pour vous. Notre service de développement sur mesure crée des systèmes adaptés à vos processus, à vos utilisateurs et aux cas particuliers qui font la spécificité de votre entreprise.",
      "Nous commençons par des ateliers de cadrage pour comprendre vos objectifs, puis nous concevons, développons, testons et déployons la solution, avec une formation et un accompagnement axés sur une adoption réelle.",
    ],
    features: [
      { title: "Cadrage et analyse", text: "Nous cartographions vos processus, vos utilisateurs et vos priorités techniques." },
      { title: "Conception de la solution", text: "Architecture et fonctionnalités définies selon votre budget et vos objectifs." },
      { title: "Développement", text: "Un développement contrôlé, avec des points d'avancement réguliers." },
      { title: "Tests", text: "Des tests approfondis pour garantir que le système fonctionne comme prévu." },
      { title: "Déploiement et formation", text: "Une mise en service en douceur, avec la formation de votre équipe." },
      { title: "Accompagnement continu", text: "Maintenance, améliorations et nouvelles fonctionnalités dans la durée." },
    ],
    benefits: [
      "Un logiciel qui correspond exactement à vos processus",
      "L'automatisation des tâches manuelles répétitives",
      "Un avantage concurrentiel grâce à des fonctionnalités uniques",
      "La pleine propriété d'une solution conçue pour vous",
    ],
    idealFor: ["Entreprises aux processus spécifiques", "Organisations à l'étroit dans les logiciels génériques", "Sociétés qui automatisent leurs tâches manuelles", "Équipes ayant besoin d'outils spécialisés"],
    seoDescription:
      "Développement de logiciels sur mesure à Maurice : des systèmes de gestion conçus autour de vos processus, de vos utilisateurs et de vos objectifs.",
  },
  "cloud-document-management": {
    headline: "Cloud, hébergement, sauvegarde et gestion documentaire abordables, pour toutes les tailles d'organisation.",
    overview: [
      "Nous aidons les organisations à passer au cloud et à reprendre le contrôle de leurs documents. Nos services couvrent l'hébergement cloud, la sauvegarde, les licences, la mise en place et le support, avec des offres pensées pour les petites, moyennes et grandes organisations.",
      "Nos solutions de gestion électronique des documents (GED) remplacent le papier et les fichiers dispersés par un espace numérique sécurisé, bien organisé et facile à consulter.",
    ],
    features: [
      { title: "Hébergement cloud", text: "Un hébergement fiable pour vos applications et vos données." },
      { title: "Sauvegarde et restauration", text: "Des sauvegardes régulières qui protègent votre entreprise contre la perte de données." },
      { title: "Gestion documentaire", text: "Stockez, classez, recherchez et partagez vos documents en toute sécurité." },
      { title: "Licences", text: "Des offres de licences abordables pour les organisations de toutes tailles." },
      { title: "Mise en place", text: "Installation, migration et configuration assurées par notre équipe." },
      { title: "Support", text: "Une assistance continue pour que tout fonctionne sans accroc." },
    ],
    benefits: [
      "Un accès sécurisé à vos fichiers et systèmes, où que vous soyez",
      "Moins de papier et des coûts de stockage réduits",
      "Une protection contre la perte de données",
      "Des documents retrouvés plus rapidement",
    ],
    idealFor: ["Organisations qui gèrent beaucoup de documents", "Entreprises qui réduisent le papier", "Sociétés ayant besoin de sauvegardes fiables", "Petites, moyennes et grandes organisations"],
    seoDescription:
      "Services cloud et gestion documentaire à Maurice : hébergement, sauvegarde, licences, mise en place et support de votre système de gestion électronique des documents.",
  },
  "it-security-hardware-networks": {
    headline: "Protection des données, sécurité des infrastructures, matériel et réseaux, de bout en bout.",
    overview: [
      "Nous protégeons vos données et assurons le bon fonctionnement de votre infrastructure. Nos services de sécurité informatique couvrent la protection des données, la sécurité des infrastructures et la conformité, tandis que nos solutions matériel et réseau fournissent l'équipement et la connectivité dont votre entreprise a besoin.",
      "De la fourniture d'équipements à la conception et à la sécurisation de vos réseaux, vous disposez d'un seul partenaire technologique pour toute votre base informatique.",
    ],
    features: [
      { title: "Protection des données", text: "Des mesures qui préservent la sécurité de vos informations sensibles." },
      { title: "Sécurité des infrastructures", text: "Protection des serveurs, des systèmes et des postes de travail." },
      { title: "Conformité", text: "Un accompagnement pour répondre aux exigences de sécurité et de protection des données." },
      { title: "Fourniture de matériel", text: "Ordinateurs, serveurs, périphériques et appareils biométriques." },
      { title: "Solutions réseau", text: "Conception, installation et maintenance de réseaux fiables." },
      { title: "Support technique", text: "Une assistance pour résoudre les incidents et garder vos systèmes en bon état." },
    ],
    benefits: [
      "Moins de risques de fuite de données et d'interruptions",
      "Une infrastructure fiable et bien entretenue",
      "Un seul partenaire pour le logiciel, le matériel et les réseaux",
      "La tranquillité d'esprit pour la direction et le personnel",
    ],
    idealFor: ["Entreprises qui traitent des données sensibles", "Bureaux qui installent ou modernisent leur réseau", "Organisations qui ont besoin de matériel", "Sociétés qui renforcent leur sécurité informatique"],
    seoDescription:
      "Sécurité informatique, matériel et réseaux à Maurice : protection des données, sécurité des infrastructures, conformité, fourniture de matériel et réseaux.",
  },
};

const detailsByLang: Record<Lang, Record<string, ServiceDetail>> = { en: serviceDetails, fr: serviceDetailsFr };

/** Service summary (title, icon, slug...) merged with its detail page content, in the given language (English by default). */
export function getService(slug: string, lang: Lang = "en") {
  const service = getCompanyProfile(lang).services.find((item) => item.slug === slug);
  const detail = detailsByLang[lang][slug];
  if (!service || !detail) return undefined;
  return { ...service, ...detail };
}
