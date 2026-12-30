import type { LocalLandingContent, LocalLandingPage } from "@/components/localLanding/types";

// "Software Development Company in Vacoas-Phoenix" landing page (content from Macro_Solution_Vacoas_Phoenix_SEO.html).

const en: LocalLandingContent = {
  seo: {
    title: "Software Development Company in Vacoas-Phoenix | Macro Solution",
    description:
      "Macro Solution provides custom software, web and mobile apps, ERP, PRIMUS HRMS, POS and IT services for businesses in Vacoas-Phoenix, Mauritius.",
    imageAlt: "Software development company in Vacoas-Phoenix, Mauritius - Macro Solution",
  },
  serviceName: "Software Development in Vacoas-Phoenix",
  breadcrumb: { home: "Home", services: "Services", current: "Software Development in Vacoas-Phoenix" },
  hero: {
    kicker: "Vacoas-Phoenix \u00b7 Mauritius",
    title: "Software Development Company in Vacoas-Phoenix, Mauritius",
    text: "Make everyday operations easier with software suited to your business. Macro Solution Ltd serves organisations in Vacoas-Phoenix with custom applications, web and mobile development, ERP, PRIMUS HRMS, point-of-sale and inventory solutions, supported by our Mauritius-based IT team.",
    primary: "Discuss your software requirements",
    call: "Call +230 57680 610",
    note: "18+ years of experience \u00b7 Business software and infrastructure \u00b7 Mauritius-based support",
  },
  intro: {
    title: "Digital Solutions for the Way Your Business Operates",
    paragraphs: [
      "For businesses in Vacoas-Phoenix, the challenges of managing a busy counter, keeping stock records accurate or organising staff schedules can quickly expose weaknesses in disconnected software. A retailer may find that sales recorded at the till do not match the warehouse spreadsheet. A training provider might spend valuable staff time reconciling enrolment records and payment information. These are everyday processes that can benefit from a better system.",
      "Macro Solution begins by examining the work itself. We discuss how an order moves through your organisation, where information is entered, who needs to approve a request and which reports your managers use. This helps establish practical software requirements rather than simply selecting a list of features.",
      "Whether you operate from a single premises or coordinate multiple branches, the project scope can be shaped around the most pressing operational needs. An established business application may be suitable for standard activities, while a custom software solution can be considered for workflows that require a different approach. The important decision is to choose technology based on the problem it needs to solve.",
    ],
    aside: {
      title: "Start with a clear business objective",
      items: [
        "Improve inventory visibility across outlets.",
        "Reduce repetitive administrative tasks.",
        "Make customer information easier to access.",
        "Connect staff, finance and operational workflows.",
      ],
      text: "Identify which changes would make the biggest difference to your team before deciding on a full system.",
      link: { label: "Speak to our technology team", href: "#contact" },
    },
  },
  services: {
    kicker: "Our services",
    title: "Our Software Development and IT Services in Vacoas-Phoenix",
    intro:
      "Macro Solution offers both ready-made business software and tailored development. Explore the following services and discuss the functionality, integrations and maintenance arrangements required for your project.",
    tiles: [
      {
        title: "Custom Software Development",
        text: "Design a system around your existing procedures, staff responsibilities and business rules. Custom applications can be considered for approval workflows, customer records, scheduling tools, operational dashboards and other specialised requirements that generic tools may not address.",
        link: { label: "Custom software development", href: "/services/custom-software-development" },
      },
      {
        title: "Web Application Development",
        text: "Provide staff and customers with access to business information through a browser. Depending on the scope, a web platform can support customer portals, order requests, bookings or reporting, with responsive interfaces and suitable permissions for different users.",
        link: { label: "Web application development", href: "/services/web-application-development" },
      },
      {
        title: "Mobile App Development",
        text: "Help field workers and customers complete their tasks from smartphones. Discuss mobile features for service requests, order updates, appointments, delivery records or attendance. Platform requirements, offline access and integration needs should be agreed before implementation.",
        link: { label: "Mobile application development", href: "/services/mobile-application-development" },
      },
      {
        title: "ERP and Connected Business Systems",
        text: "Coordinate finance, purchasing, inventory, sales and management information through an integrated system. Customer relationship workflows can also be considered during custom development or integration planning, according to your existing tools and process requirements.",
        link: { label: "Enterprise resource planning", href: "/services/enterprise-resource-planning" },
      },
      {
        title: "Cloud and Document Management",
        text: "Plan how teams will access and organise shared records, including quotations, invoices, personnel information and operational documents. Discuss cloud hosting, secure access, recovery and integration options to establish a suitable environment for the new application.",
        link: { label: "Cloud and document management", href: "/services/cloud-document-management" },
      },
      {
        title: "IT Security, Hardware and Networking",
        text: "Consider infrastructure alongside the application. Multiple branches may require dependable connectivity, suitable devices and controlled access to business systems. Macro Solution also offers security, hardware and networking services to support your overall IT requirements.",
        link: { label: "IT security and networking", href: "/services/it-security-hardware-networks" },
      },
    ],
  },
  primus: {
    kicker: "PRIMUS products",
    title: "PRIMUS Software for Retail, HR and Inventory Management",
    text: "When a business needs common functionality such as payroll, point-of-sale or stock management, a packaged software solution can be a practical alternative to a completely new build. The PRIMUS product family from Macro Solution provides dedicated business tools for these areas. A demonstration can help you understand the available features and discuss configuration for your particular operation.",
    tiles: [
      {
        title: "PRIMUS HRMS and Payroll",
        text: "Organise employee information, attendance, leave, overtime, payslips and payroll reporting. Businesses with different shifts or departments can discuss the relevant employee records, approval rules and Mauritian statutory requirements before configuring their system.",
        link: { label: "Payroll and HR software", href: "/services/payroll-hr-software" },
      },
      {
        title: "PRIMUS POS",
        text: "Manage checkout, customer transactions, sales reports and stock updates. For retailers operating several counters or outlets, connecting the sales workflow to consistent product data can make it easier to review daily activity and identify discrepancies.",
        link: { label: "Point-of-sale software", href: "/services/pos" },
      },
      {
        title: "PRIMUS Stock & Inventory",
        text: "Review inventory quantities, purchase records, stock movements and supplier information. Discuss transfer and replenishment workflows for businesses with storage areas or outlets in different locations, so the system reflects how goods actually move.",
        link: { label: "Explore PRIMUS products", href: "/products" },
      },
    ],
    cta: "Request a PRIMUS demonstration",
  },
  industries: {
    kicker: "Industries",
    title: "Industries That Can Benefit from Business Software",
    intro:
      "These are examples of projects and workflow requirements suitable for discussion with our team. Each solution depends on the organisation's needs, existing systems and agreed technical scope.",
    tiles: [
      {
        title: "Retail and Wholesale",
        text: "Bring together sales records, product information and available stock. Inventory reports can help managers monitor replenishment requirements, while customer and supplier records support daily purchasing and service activities.",
      },
      {
        title: "Manufacturing and Workshops",
        text: "Explore systems for materials tracking, purchase approvals, work orders and internal reporting. Clear records can help production and administrative staff coordinate tasks and understand the progress of open jobs.",
      },
      {
        title: "Education and Training",
        text: "Discuss digital enrolment, course schedules, attendance, fee records and parent or student communications. The project can consider appropriate user access for administrators, instructors and students.",
      },
      {
        title: "Clinics and Appointment-Based Services",
        text: "Plan appointment requests, scheduling and administrative workflows. Any system handling personal or health information must be assessed for appropriate access controls, privacy and data handling obligations.",
      },
      {
        title: "Transport and Field Services",
        text: "Coordinate work assignments, dispatch records, service visits and proof of delivery. Mobile tools and external integrations can be evaluated if the necessary information and permissions are available.",
      },
      {
        title: "Small and Multi-Branch Businesses",
        text: "Start with a focused tool and expand as operational requirements develop. A consistent approach to reporting and user roles can support managers when responsibilities are shared across branches.",
      },
    ],
  },
  planning: {
    title: "Design, Integration and Data Migration",
    paragraphs: [
      "Before writing code, consider how people will interact with the software. An ordering screen used by busy counter staff should be straightforward, while a management dashboard should prioritise the reports necessary for decisions. Discuss user journeys, layouts, prototypes and acceptance criteria with the development team before committing to the final design.",
      "Existing systems also need careful attention. If you want to connect your new software to accounting tools, payment gateways or messaging platforms, availability of APIs and their documentation should be checked. Integration feasibility varies according to third-party access, data formats, permissions and security requirements.",
      "When importing records from spreadsheets or legacy applications, confirm what information is accurate, what should be kept and how the new records will be checked. A planned migration and reconciliation process helps your team prepare for switching systems without unnecessary disruption.",
      "For a business in Mauritius with multilingual customers or local billing requirements, specify English and French interfaces, Mauritian rupees (MUR), reporting conventions and applicable data protection requirements during discovery. The complete requirements and responsibilities should be documented in the project agreement.",
    ],
    aside: {
      title: "Prepare for your first consultation",
      items: [
        "Current software and spreadsheets",
        "Required user roles and access permissions",
        "Data import, export and backup needs",
        "Billing, reporting and language requirements",
        "Interfaces with existing business systems",
        "Preferred rollout and training arrangements",
      ],
    },
  },
  process: {
    kicker: "Our process",
    title: "How We Approach a Software Development Project",
    intro:
      "A defined implementation plan helps your staff understand what will change, how progress will be reviewed and what needs to be ready before the software is launched.",
    stepLabel: "Step",
    steps: [
      {
        title: "Consultation and Discovery",
        text: "Discuss business goals, current procedures, users, constraints and the intended result. Identify the priority areas for improvement.",
      },
      {
        title: "Requirements and Planning",
        text: "Agree the features, dependencies, project scope and estimated milestones. Assess whether an existing product or tailored development is appropriate.",
      },
      {
        title: "User Experience and Design",
        text: "Review workflows and screen requirements. Where included in the project scope, use prototypes and feedback to establish how the software should operate.",
      },
      {
        title: "Development and Integration",
        text: "Implement the agreed features and configurations, and discuss progress and changes as work advances.",
      },
      {
        title: "Testing, Deployment and Training",
        text: "Validate agreed functionality, permissions, data accuracy and device compatibility. Prepare staff and complete the planned rollout.",
      },
      {
        title: "Maintenance and Improvement",
        text: "Review usage after launch and discuss corrections, support, maintenance and improvements under the agreed service arrangements.",
      },
    ],
  },
  why: {
    title: "Why Choose Macro Solution for Your Vacoas-Phoenix Business?",
    paragraphs: [
      "Working with a technology partner who covers both business applications and supporting IT infrastructure can be useful when several parts of your operation need to change together. With more than 18 years of experience, Macro Solution provides packaged software and custom development from its Mauritius-based team. We encourage a clear discussion of which tools suit the business, instead of automatically recommending a fully custom solution.",
    ],
    points: [
      "Business-focused planning that considers existing systems and operational needs.",
      "PRIMUS products for HRMS, payroll, POS and inventory.",
      "Custom application development for specialised workflows.",
      "IT infrastructure, cloud and document management services.",
      "Implementation, training and support as agreed for the project.",
    ],
    closing: {
      before:
        "Our office is in Port Louis, and we welcome software enquiries from organisations in Vacoas-Phoenix. Learn more ",
      aboutLabel: "about Macro Solution",
      middle: " or browse our ",
      servicesLabel: "business technology services",
      after: " before discussing your project.",
    },
  },
  faq: {
    kicker: "FAQ",
    title: "Frequently Asked Questions",
    items: [
      {
        question: "What services does a software development company in Vacoas-Phoenix provide?",
        answer:
          "Macro Solution offers custom business software, web and mobile application development, ERP, POS, payroll and HR software, cloud and document management, IT security, hardware and networking. We discuss your requirements to identify the right product or development approach.",
      },
      {
        question: "Is custom software suitable for a small business?",
        answer:
          "Yes. A small business can begin with a focused application for a particular workflow, such as order tracking, appointment scheduling or stock management. The scope should reflect the available budget and the benefits expected from the first release.",
      },
      {
        question: "How much does software development cost in Vacoas-Phoenix?",
        answer:
          "Pricing depends on the number of features, users, integrations, migration work and support required. A discussion with Macro Solution can help establish a clear scope before a project-specific quotation is prepared.",
      },
      {
        question: "How long does a custom software project take?",
        answer:
          "A focused application may take weeks, while an integrated system can take several months or longer. A dependable estimate requires agreed requirements, dependencies, testing and deployment plans.",
      },
      {
        question: "Can you migrate our existing records into a new system?",
        answer:
          "Data migration can be assessed during discovery. The team needs to understand the source formats, quality, access permissions and record volumes, then agree a migration and validation plan with suitable backups.",
      },
      {
        question: "Can Macro Solution support English and French users and Mauritian rupee billing?",
        answer:
          "Specify language and currency requirements at the start of your project. The team can assess bilingual interfaces, MUR-based transactions, reporting and any applicable statutory requirements as part of the agreed scope.",
      },
      {
        question: "Who owns the software, source code and business data?",
        answer:
          "Ownership and licensing terms depend on whether you choose a packaged product, a configured solution or a custom development project. Confirm the contractual rights to source code, data, hosting accounts, exports and documentation before development begins.",
      },
      {
        question: "Do you provide software support after launch?",
        answer:
          "Implementation, training and continuing technical support can form part of an agreed service plan. Confirm the coverage, response times, maintenance responsibilities and costs with Macro Solution before the launch.",
      },
    ],
  },
  contact: {
    kicker: "Get in touch",
    title: "Start Your Next Software Project in Vacoas-Phoenix",
    text: "Tell us which process you need to improve, which tools you currently use and what you would like your software to achieve. Whether the next step is a PRIMUS product demonstration or a custom development assessment, contact Macro Solution to discuss a practical way forward.",
    primary: "Request a consultation",
    email: "Email our team",
    officeTitle: "Macro Solution Ltd \u2014 Port Louis office",
    formSource: "Vacoas-Phoenix landing page",
  },
};

const fr: LocalLandingContent = {
  seo: {
    title: "Développement de logiciels à Vacoas-Phoenix | Macro Solution",
    description:
      "Macro Solution conçoit logiciels sur mesure, applications web et mobiles, ERP, PRIMUS HRMS, POS et services informatiques à Vacoas-Phoenix, Maurice.",
    imageAlt: "Entreprise de développement de logiciels à Vacoas-Phoenix, Maurice - Macro Solution",
  },
  serviceName: "Développement de logiciels à Vacoas-Phoenix",
  breadcrumb: { home: "Accueil", services: "Services", current: "Développement de logiciels à Vacoas-Phoenix" },
  hero: {
    kicker: "Vacoas-Phoenix \u00b7 Maurice",
    title: "Entreprise de développement de logiciels à Vacoas-Phoenix, Maurice",
    text: "Simplifiez vos opérations quotidiennes grâce à des logiciels adaptés à votre entreprise. Macro Solution Ltd accompagne les organisations de Vacoas-Phoenix avec des applications sur mesure, le développement web et mobile, l'ERP, PRIMUS HRMS ainsi que des solutions de point de vente et de gestion des stocks, avec le soutien de notre équipe informatique basée à Maurice.",
    primary: "Parlons de vos besoins logiciels",
    call: "Appelez le +230 57680 610",
    note: "Plus de 18 ans d'expérience \u00b7 Logiciels de gestion et infrastructure \u00b7 Assistance basée à Maurice",
  },
  intro: {
    title: "Des solutions numériques adaptées au fonctionnement de votre entreprise",
    paragraphs: [
      "Pour les entreprises de Vacoas-Phoenix, gérer un comptoir très fréquenté, tenir des registres de stock exacts ou organiser les plannings du personnel peut vite révéler les faiblesses de logiciels mal reliés entre eux. Un commerçant peut constater que les ventes enregistrées en caisse ne correspondent pas au tableur de l'entrepôt. Un organisme de formation peut consacrer un temps précieux à rapprocher les dossiers d'inscription et les informations de paiement. Ce sont des processus quotidiens qui peuvent tirer parti d'un meilleur système.",
      "Macro Solution commence par examiner le travail lui-même. Nous étudions avec vous le parcours d'une commande au sein de votre organisation, les points de saisie des informations, les personnes chargées d'approuver une demande et les rapports utilisés par vos responsables. Cela permet de définir des besoins logiciels concrets plutôt que de simplement choisir une liste de fonctionnalités.",
      "Que vous exerciez depuis un seul site ou coordonniez plusieurs succursales, le périmètre du projet peut être défini en fonction des besoins opérationnels les plus urgents. Une application de gestion éprouvée peut convenir aux activités courantes, tandis qu'une solution logicielle sur mesure peut être envisagée pour les processus qui exigent une approche différente. L'essentiel est de choisir la technologie en fonction du problème à résoudre.",
    ],
    aside: {
      title: "Partez d'un objectif métier clair",
      items: [
        "Améliorer la visibilité des stocks entre les points de vente.",
        "Réduire les tâches administratives répétitives.",
        "Faciliter l'accès aux informations clients.",
        "Relier les processus RH, financiers et opérationnels.",
      ],
      text: "Identifiez les changements qui feraient la plus grande différence pour votre équipe avant d'opter pour un système complet.",
      link: { label: "Échangez avec notre équipe technique", href: "#contact" },
    },
  },
  services: {
    kicker: "Nos services",
    title: "Nos services de développement logiciel et informatiques à Vacoas-Phoenix",
    intro:
      "Macro Solution propose à la fois des logiciels de gestion prêts à l'emploi et du développement sur mesure. Découvrez les services ci-dessous et discutez des fonctionnalités, des intégrations et des modalités de maintenance nécessaires à votre projet.",
    tiles: [
      {
        title: "Développement de logiciels sur mesure",
        text: "Concevez un système autour de vos procédures existantes, des responsabilités de votre personnel et de vos règles de gestion. Des applications sur mesure peuvent être envisagées pour les circuits d'approbation, les dossiers clients, les outils de planification, les tableaux de bord opérationnels et d'autres besoins spécifiques que les outils génériques ne couvrent pas forcément.",
        link: { label: "Développement de logiciels sur mesure", href: "/services/custom-software-development" },
      },
      {
        title: "Développement d'applications web",
        text: "Donnez à votre personnel et à vos clients accès aux informations de l'entreprise depuis un navigateur. Selon le périmètre, une plateforme web peut prendre en charge des portails clients, des demandes de commande, des réservations ou des rapports, avec des interfaces adaptatives et des droits d'accès propres à chaque type d'utilisateur.",
        link: { label: "Développement d'applications web", href: "/services/web-application-development" },
      },
      {
        title: "Développement d'applications mobiles",
        text: "Aidez vos équipes de terrain et vos clients à accomplir leurs tâches depuis un smartphone. Discutez des fonctionnalités mobiles pour les demandes d'intervention, le suivi des commandes, les rendez-vous, les preuves de livraison ou les présences. Les plateformes visées, l'accès hors ligne et les besoins d'intégration doivent être convenus avant la mise en œuvre.",
        link: { label: "Développement d'applications mobiles", href: "/services/mobile-application-development" },
      },
      {
        title: "ERP et systèmes de gestion connectés",
        text: "Coordonnez la finance, les achats, les stocks, les ventes et les informations de gestion au sein d'un système intégré. La gestion de la relation client peut également être envisagée lors du développement sur mesure ou de la planification de l'intégration, en fonction de vos outils existants et de vos processus.",
        link: { label: "Progiciel de gestion intégré (ERP)", href: "/services/enterprise-resource-planning" },
      },
      {
        title: "Cloud et gestion documentaire",
        text: "Prévoyez la manière dont vos équipes accéderont aux documents partagés et les organiseront, notamment les devis, les factures, les données du personnel et les documents opérationnels. Discutez de l'hébergement cloud, de l'accès sécurisé, de la restauration et des options d'intégration afin de mettre en place un environnement adapté à la nouvelle application.",
        link: { label: "Cloud et gestion documentaire", href: "/services/cloud-document-management" },
      },
      {
        title: "Sécurité informatique, matériel et réseaux",
        text: "Pensez à l'infrastructure en même temps qu'à l'application. Plusieurs succursales peuvent nécessiter une connectivité fiable, des équipements adaptés et un accès contrôlé aux systèmes de l'entreprise. Macro Solution propose également des services de sécurité, de matériel et de réseaux pour répondre à l'ensemble de vos besoins informatiques.",
        link: { label: "Sécurité informatique et réseaux", href: "/services/it-security-hardware-networks" },
      },
    ],
  },
  primus: {
    kicker: "Produits PRIMUS",
    title: "Logiciels PRIMUS pour la vente au détail, les RH et la gestion des stocks",
    text: "Lorsqu'une entreprise a besoin de fonctionnalités courantes comme la paie, le point de vente ou la gestion des stocks, un logiciel prêt à l'emploi peut constituer une alternative pratique à un développement entièrement nouveau. La gamme PRIMUS de Macro Solution propose des outils de gestion dédiés à ces domaines. Une démonstration peut vous aider à comprendre les fonctionnalités disponibles et à discuter de la configuration adaptée à votre activité.",
    tiles: [
      {
        title: "PRIMUS HRMS et paie",
        text: "Organisez les informations sur les employés, les présences, les congés, les heures supplémentaires, les bulletins de paie et les rapports de paie. Les entreprises travaillant avec différentes équipes ou différents services peuvent examiner les dossiers du personnel, les règles d'approbation et les obligations légales mauriciennes concernées avant de configurer leur système.",
        link: { label: "Logiciel de paie et RH", href: "/services/payroll-hr-software" },
      },
      {
        title: "PRIMUS POS",
        text: "Gérez l'encaissement, les transactions clients, les rapports de ventes et la mise à jour des stocks. Pour les commerçants disposant de plusieurs caisses ou points de vente, relier le processus de vente à des données produits cohérentes peut faciliter le suivi de l'activité quotidienne et la détection des écarts.",
        link: { label: "Logiciel de point de vente", href: "/services/pos" },
      },
      {
        title: "PRIMUS Stock & Inventory",
        text: "Consultez les quantités en stock, les historiques d'achat, les mouvements de stock et les informations fournisseurs. Discutez des processus de transfert et de réapprovisionnement pour les entreprises disposant d'entrepôts ou de points de vente sur différents sites, afin que le système reflète la circulation réelle des marchandises.",
        link: { label: "Découvrir les produits PRIMUS", href: "/products" },
      },
    ],
    cta: "Demander une démonstration PRIMUS",
  },
  industries: {
    kicker: "Secteurs",
    title: "Les secteurs qui peuvent tirer parti des logiciels de gestion",
    intro:
      "Voici des exemples de projets et de besoins à aborder avec notre équipe. Chaque solution dépend des besoins de l'organisation, de ses systèmes existants et du périmètre technique convenu.",
    tiles: [
      {
        title: "Commerce de détail et de gros",
        text: "Réunissez les ventes, les informations produits et les stocks disponibles. Les rapports d'inventaire peuvent aider les responsables à suivre les besoins de réapprovisionnement, tandis que les fiches clients et fournisseurs facilitent les achats et le service au quotidien.",
      },
      {
        title: "Industrie et ateliers",
        text: "Étudiez des systèmes de suivi des matières, d'approbation des achats, d'ordres de fabrication et de reporting interne. Des données claires peuvent aider le personnel de production et administratif à coordonner les tâches et à suivre l'avancement des travaux en cours.",
      },
      {
        title: "Éducation et formation",
        text: "Discutez des inscriptions en ligne, des emplois du temps, des présences, du suivi des frais et de la communication avec les parents ou les étudiants. Le projet peut prévoir des accès adaptés pour les administrateurs, les formateurs et les étudiants.",
      },
      {
        title: "Cliniques et services sur rendez-vous",
        text: "Organisez les demandes de rendez-vous, la planification et les processus administratifs. Tout système traitant des données personnelles ou de santé doit être évalué au regard des contrôles d'accès, de la confidentialité et des obligations de traitement des données.",
      },
      {
        title: "Transport et services sur le terrain",
        text: "Coordonnez les affectations, les bons d'expédition, les interventions et les preuves de livraison. Des outils mobiles et des intégrations externes peuvent être étudiés si les informations et autorisations nécessaires sont disponibles.",
      },
      {
        title: "Petites entreprises et entreprises multisites",
        text: "Commencez par un outil ciblé et faites-le évoluer au fil de vos besoins opérationnels. Une approche cohérente des rapports et des rôles utilisateurs peut aider les responsables lorsque les tâches sont réparties entre plusieurs succursales.",
      },
    ],
  },
  planning: {
    title: "Conception, intégration et migration des données",
    paragraphs: [
      "Avant d'écrire la moindre ligne de code, réfléchissez à la manière dont les utilisateurs se serviront du logiciel. Un écran de commande utilisé par un personnel de comptoir très sollicité doit être simple, tandis qu'un tableau de bord de direction doit mettre en avant les rapports nécessaires à la prise de décision. Discutez des parcours utilisateurs, des maquettes, des prototypes et des critères de recette avec l'équipe de développement avant de valider la conception finale.",
      "Les systèmes existants méritent également une attention particulière. Si vous souhaitez relier votre nouveau logiciel à des outils comptables, des passerelles de paiement ou des plateformes de messagerie, la disponibilité des API et de leur documentation doit être vérifiée. La faisabilité d'une intégration varie selon l'accès offert par les tiers, les formats de données, les autorisations et les exigences de sécurité.",
      "Lors de l'importation de données depuis des tableurs ou d'anciennes applications, vérifiez quelles informations sont exactes, lesquelles doivent être conservées et comment les nouvelles données seront contrôlées. Un processus de migration et de rapprochement planifié aide votre équipe à préparer le changement de système sans perturbation inutile.",
      "Pour une entreprise à Maurice ayant une clientèle multilingue ou des exigences de facturation locales, précisez dès la phase de cadrage les interfaces en anglais et en français, l'usage des roupies mauriciennes (MUR), les conventions de reporting et les obligations applicables en matière de protection des données. L'ensemble des exigences et des responsabilités doit être consigné dans le contrat de projet.",
    ],
    aside: {
      title: "Préparez votre première consultation",
      items: [
        "Logiciels et tableurs actuels",
        "Rôles utilisateurs et droits d'accès nécessaires",
        "Besoins d'import, d'export et de sauvegarde des données",
        "Exigences de facturation, de reporting et de langue",
        "Interfaces avec les systèmes de gestion existants",
        "Modalités de déploiement et de formation souhaitées",
      ],
    },
  },
  process: {
    kicker: "Notre démarche",
    title: "Notre approche d'un projet de développement logiciel",
    intro:
      "Un plan de mise en œuvre bien défini aide votre personnel à comprendre ce qui va changer, comment l'avancement sera suivi et ce qui doit être prêt avant le lancement du logiciel.",
    stepLabel: "Étape",
    steps: [
      {
        title: "Consultation et découverte",
        text: "Échangeons sur vos objectifs, vos procédures actuelles, vos utilisateurs, vos contraintes et le résultat attendu. Identifions les domaines d'amélioration prioritaires.",
      },
      {
        title: "Exigences et planification",
        text: "Convenons des fonctionnalités, des dépendances, du périmètre du projet et des jalons prévisionnels. Déterminons si un produit existant ou un développement sur mesure est le plus approprié.",
      },
      {
        title: "Expérience utilisateur et conception",
        text: "Examinons les processus et les besoins en écrans. Lorsque le périmètre du projet le prévoit, utilisons des prototypes et vos retours pour définir le fonctionnement du logiciel.",
      },
      {
        title: "Développement et intégration",
        text: "Mettons en œuvre les fonctionnalités et configurations convenues, et faisons le point sur l'avancement et les modifications au fil des travaux.",
      },
      {
        title: "Tests, déploiement et formation",
        text: "Validons les fonctionnalités convenues, les droits d'accès, l'exactitude des données et la compatibilité des appareils. Préparons le personnel et menons à bien le déploiement prévu.",
      },
      {
        title: "Maintenance et amélioration",
        text: "Analysons l'utilisation après le lancement et discutons des corrections, de l'assistance, de la maintenance et des améliorations dans le cadre des modalités de service convenues.",
      },
    ],
  },
  why: {
    title: "Pourquoi choisir Macro Solution pour votre entreprise à Vacoas-Phoenix ?",
    paragraphs: [
      "Travailler avec un partenaire technologique qui couvre à la fois les applications de gestion et l'infrastructure informatique associée peut être utile lorsque plusieurs aspects de votre activité doivent évoluer en même temps. Forte de plus de 18 ans d'expérience, Macro Solution propose des logiciels prêts à l'emploi et du développement sur mesure grâce à son équipe basée à Maurice. Nous privilégions un échange clair sur les outils qui conviennent à votre entreprise, plutôt que de recommander systématiquement une solution entièrement sur mesure.",
    ],
    points: [
      "Une planification axée sur votre activité, qui tient compte des systèmes existants et des besoins opérationnels.",
      "Des produits PRIMUS pour les RH (HRMS), la paie, le point de vente (POS) et les stocks.",
      "Le développement d'applications sur mesure pour les processus spécifiques.",
      "Des services d'infrastructure informatique, de cloud et de gestion documentaire.",
      "La mise en œuvre, la formation et l'assistance convenues pour le projet.",
    ],
    closing: {
      before:
        "Notre bureau se trouve à Port-Louis et nous accueillons volontiers les demandes des organisations de Vacoas-Phoenix en matière de logiciels. ",
      aboutLabel: "Découvrez Macro Solution",
      middle: " ou parcourez nos ",
      servicesLabel: "services technologiques pour les entreprises",
      after: " avant de nous parler de votre projet.",
    },
  },
  faq: {
    kicker: "FAQ",
    title: "Questions fréquentes",
    items: [
      {
        question: "Quels services propose une entreprise de développement de logiciels à Vacoas-Phoenix ?",
        answer:
          "Macro Solution propose des logiciels de gestion sur mesure, le développement d'applications web et mobiles, l'ERP, le POS, des logiciels de paie et de RH, le cloud et la gestion documentaire, ainsi que la sécurité informatique, le matériel et les réseaux. Nous étudions vos besoins afin de déterminer le produit ou l'approche de développement le plus adapté.",
      },
      {
        question: "Un logiciel sur mesure convient-il à une petite entreprise ?",
        answer:
          "Oui. Une petite entreprise peut commencer par une application ciblée sur un processus précis, comme le suivi des commandes, la prise de rendez-vous ou la gestion des stocks. Le périmètre doit tenir compte du budget disponible et des bénéfices attendus de la première version.",
      },
      {
        question: "Combien coûte le développement d'un logiciel à Vacoas-Phoenix ?",
        answer:
          "Le prix dépend du nombre de fonctionnalités, d'utilisateurs et d'intégrations, ainsi que du travail de migration et de l'assistance nécessaires. Un échange avec Macro Solution permet de définir un périmètre clair avant l'établissement d'un devis propre au projet.",
      },
      {
        question: "Combien de temps dure un projet de logiciel sur mesure ?",
        answer:
          "Une application ciblée peut prendre quelques semaines, tandis qu'un système intégré peut demander plusieurs mois, voire davantage. Une estimation fiable suppose des exigences, des dépendances, des tests et un plan de déploiement convenus.",
      },
      {
        question: "Pouvez-vous migrer nos données existantes vers un nouveau système ?",
        answer:
          "La migration des données peut être évaluée pendant la phase de découverte. L'équipe doit comprendre les formats sources, la qualité des données, les droits d'accès et les volumes, puis convenir d'un plan de migration et de validation avec des sauvegardes appropriées.",
      },
      {
        question: "Macro Solution peut-elle prendre en charge des utilisateurs anglophones et francophones et la facturation en roupies mauriciennes ?",
        answer:
          "Précisez vos exigences de langue et de devise dès le début du projet. L'équipe peut étudier les interfaces bilingues, les transactions en MUR, le reporting et les éventuelles obligations légales applicables dans le cadre du périmètre convenu.",
      },
      {
        question: "À qui appartiennent le logiciel, le code source et les données de l'entreprise ?",
        answer:
          "Les conditions de propriété et de licence dépendent du choix d'un produit prêt à l'emploi, d'une solution configurée ou d'un développement sur mesure. Vérifiez les droits contractuels sur le code source, les données, les comptes d'hébergement, les exports et la documentation avant le début du développement.",
      },
      {
        question: "Assurez-vous l'assistance du logiciel après son lancement ?",
        answer:
          "La mise en œuvre, la formation et l'assistance technique continue peuvent faire partie d'un contrat de service convenu. Vérifiez avec Macro Solution la couverture, les délais d'intervention, les responsabilités de maintenance et les coûts avant le lancement.",
      },
    ],
  },
  contact: {
    kicker: "Contactez-nous",
    title: "Lancez votre prochain projet logiciel à Vacoas-Phoenix",
    text: "Dites-nous quel processus vous souhaitez améliorer, quels outils vous utilisez actuellement et ce que vous attendez de votre logiciel. Que la prochaine étape soit une démonstration d'un produit PRIMUS ou l'évaluation d'un développement sur mesure, contactez Macro Solution pour définir ensemble une démarche concrète.",
    primary: "Demander une consultation",
    email: "Écrire à notre équipe",
    officeTitle: "Macro Solution Ltd \u2014 bureau de Port-Louis",
    formSource: "Vacoas-Phoenix landing page",
  },
};

export const vacoasPhoenixPage: LocalLandingPage = {
  path: "/custom-software-development-vacoas-phoenix",
  city: "Vacoas-Phoenix",
  en,
  fr,
};
