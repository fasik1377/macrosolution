import type { LocalLandingContent, LocalLandingPage } from "@/components/localLanding/types";

// "Software Development Company in Port Louis" landing page (content from Macro_Solution_Port_Louis_SEO.html).

const en: LocalLandingContent = {
  seo: {
    title: "Software Development Company in Port Louis | Macro Solution",
    description:
      "Macro Solution develops custom software, web and mobile apps, ERP, PRIMUS HRMS, POS and cloud solutions for businesses in Port Louis, Mauritius.",
    imageAlt: "Software development company in Port Louis, Mauritius - Macro Solution",
  },
  serviceName: "Software Development in Port Louis",
  breadcrumb: { home: "Home", services: "Services", current: "Software Development in Port Louis" },
  hero: {
    kicker: "Port Louis \u00b7 Mauritius",
    title: "Software Development Company in Port Louis, Mauritius",
    text: "Macro Solution Ltd helps organisations build practical software for the way they work. From customer portals and mobile applications to ERP, PRIMUS HRMS, POS and stock management, we help you connect business processes, improve access to information and reduce unnecessary manual work.",
    primary: "Discuss your software project",
    call: "Call +230 57680 610",
    note: "Mauritius-based technology team \u00b7 18+ years of experience \u00b7 Port Louis office",
  },
  intro: {
    title: "Build Software Around Your Business, Not the Other Way Round",
    paragraphs: [
      "Businesses operating in Port Louis often need to coordinate customers, suppliers, finance teams, warehouse staff and management. When those teams use separate spreadsheets and disconnected applications, an ordinary order can become a chain of repeated checks, emails and manual entries. A well-planned system replaces these gaps with a consistent workflow and makes the status of each transaction easier to understand.",
      "At Macro Solution, our starting point is your business objective. We discuss what you need to change, who will use the system and which tools are already in place. A new application is not always the best answer: for some organisations, configuring an existing product or integrating the right systems provides better value. For others, a custom build is needed because their workflows are distinct.",
      "As a software development company based in Mauritius, we support organisations considering digital transformation, replacing legacy tools or introducing new services. The aim is to deliver technology that is practical to operate, maintain and extend as your requirements evolve.",
    ],
    aside: {
      title: "Where to start",
      items: [
        "List tasks your team repeats manually.",
        "Identify which information is difficult to retrieve.",
        "Choose one or two workflows to improve first.",
        "Define the users, approvals and integrations you need.",
      ],
      text: "Bring these details to your project discussion so the team can recommend an appropriate scope.",
      link: { label: "Discuss your requirements", href: "#contact" },
    },
  },
  services: {
    kicker: "Our services",
    title: "Software Development and IT Services in Port Louis",
    intro:
      "Choose an individual service or plan a connected business solution. Specific functionality, third-party integrations and delivery arrangements are agreed during discovery.",
    tiles: [
      {
        title: "Custom Software Development",
        text: "Develop tailored applications for operational approvals, customer service, internal records and management reporting. User roles and workflows can be designed to match the responsibilities within your organisation, rather than forcing staff to work around an unsuitable application.",
        link: { label: "Custom software development", href: "/services/custom-software-development" },
      },
      {
        title: "Web Application Development",
        text: "Make business tools accessible through a browser. Customer portals, booking platforms and internal dashboards can provide consistent digital access across devices. We consider performance, usability, permissions and how the application will be maintained after launch.",
        link: { label: "Web application services", href: "/services/web-application-development" },
      },
      {
        title: "Mobile Application Development",
        text: "Support teams working away from the office and customers who prefer their phones. Depending on the project, an app may help manage orders, capture field information, provide notifications or make existing processes easier to complete.",
        link: { label: "Mobile application services", href: "/services/mobile-application-development" },
      },
      {
        title: "ERP Software Solutions",
        text: "Bring purchasing, sales, inventory, finance and operational reporting into a more connected environment. ERP implementation helps organisations establish common data and procedures, with configuration guided by the needs of their different departments.",
        link: { label: "Enterprise resource planning", href: "/services/enterprise-resource-planning" },
      },
      {
        title: "Cloud and Document Management",
        text: "Discuss the most suitable hosting environment, backup arrangements and document access for your business. A document management system can make records easier to organise and retrieve while supporting the permissions that matter to your organisation.",
        link: { label: "Cloud and document management", href: "/services/cloud-document-management" },
      },
      {
        title: "IT Security, Hardware and Networks",
        text: "A business application needs dependable infrastructure. Macro Solution also provides IT security, hardware and networking services. Requirements such as access control, backup, connectivity and incident recovery should be included in the project plan.",
        link: { label: "IT infrastructure and security", href: "/services/it-security-hardware-networks" },
      },
    ],
  },
  primus: {
    kicker: "PRIMUS products",
    title: "PRIMUS Business Software for Mauritian Organisations",
    text: "Not every business needs to commission an application from scratch. Macro Solution offers the PRIMUS product family for core operational needs. During a demonstration, you can explore the relevant features and discuss how each product could be configured for your organisation.",
    tiles: [
      {
        title: "PRIMUS HRMS Mauritius",
        text: "Manage payroll, employee records, leave, overtime, attendance and employee self-service in a shared environment. The payroll solution supports Mauritian statutory calculations and reporting requirements, with the specific configuration to be reviewed for your organisation.",
        link: { label: "Payroll and HR software", href: "/services/payroll-hr-software" },
      },
      {
        title: "PRIMUS POS Mauritius",
        text: "Support retail transactions, invoicing, sales reports and stock control at one outlet or across multiple stores. A reliable point-of-sale workflow can help your sales staff and managers work with more consistent product and transaction information.",
        link: { label: "Point-of-sale software", href: "/services/pos" },
      },
      {
        title: "PRIMUS Stock & Inventory",
        text: "Review stock levels, purchase records, transfers and valuations across business locations. For organisations handling goods, clearer inventory information supports better replenishment planning and helps staff investigate discrepancies.",
        link: { label: "Explore PRIMUS products", href: "/products" },
      },
    ],
    cta: "Request a PRIMUS demo",
  },
  industries: {
    kicker: "Industries",
    title: "Technology for Businesses in Port Louis",
    intro:
      "Explore examples of business workflows that can be discussed with our team. The best approach depends on your industry, existing tools and operational priorities.",
    tiles: [
      {
        title: "Wholesale and Distribution",
        text: "Connect sales orders, purchase requests, supplier records and warehouse stock. Use approval rules and reporting to understand order progress without relying on repeated calls or separate spreadsheets.",
      },
      {
        title: "Logistics and Transport",
        text: "Plan dispatch records, delivery updates and exception handling. A portal can help staff coordinate transport tasks, while integrations can be evaluated when location or shipment data is available.",
      },
      {
        title: "Financial and Professional Services",
        text: "Organise client records, document requests, review queues and internal approvals. Security, data access, audit trails and retention requirements should be established before development begins.",
      },
      {
        title: "Retail and E-commerce",
        text: "Link customer enquiries and orders with product data, sales and stock information. Discuss POS and inventory workflows alongside any online store or customer account requirements.",
      },
      {
        title: "Hospitality and Service Businesses",
        text: "Coordinate reservation requests, service appointments, customer communication and operational reports. Design the workflow around the staff who will manage daily service delivery.",
      },
      {
        title: "Growing Small and Medium Businesses",
        text: "Start with the most time-consuming process instead of introducing too many changes at once. A phased approach can help your staff learn the new system and gather feedback before expansion.",
      },
    ],
  },
  planning: {
    title: "Integration, Security and Data Planning",
    paragraphs: [
      "When replacing an existing system, the software itself is only part of the project. Customer records, product lists, staff information and financial histories may need to move or remain accessible. We recommend identifying the data owners, migration requirements and validation checks early, so the plan accounts for both technical and business responsibilities.",
      "API connections can be evaluated for accounting software, payment gateways and other platforms where supported. Integration depends on the availability of documentation, authentication methods, commercial access and the quality of the existing data. New systems should also consider appropriate permissions, recovery procedures and the organisation\u2019s data protection obligations.",
      "For businesses serving both English- and French-speaking users, language requirements can be included during discovery. Agreeing on translations, screen layouts and acceptance criteria before implementation helps avoid unnecessary rework.",
    ],
    aside: {
      title: "Questions to address before development",
      items: [
        "Which employees and customers need access?",
        "Which current systems must remain connected?",
        "What data must be imported, protected or retained?",
        "Which reports and approvals are essential?",
        "Who will maintain the system after launch?",
      ],
    },
  },
  process: {
    kicker: "Our process",
    title: "Our Software Development Process",
    intro:
      "A clear delivery plan helps your organisation make informed decisions at each stage. Features, costs, milestones and support responsibilities should be agreed before implementation.",
    stepLabel: "Step",
    steps: [
      {
        title: "Discovery and Requirements",
        text: "Discuss your business goals, existing systems, users and operational challenges. Identify the processes the software should improve.",
      },
      {
        title: "Solution Planning",
        text: "Define the scope, architecture, delivery phases and integration needs. Consider whether PRIMUS or a tailored application is the better fit.",
      },
      {
        title: "Design and Development",
        text: "Plan screens and workflows around user needs, then build and configure the agreed features with progress reviews.",
      },
      {
        title: "Testing and Launch",
        text: "Check functionality, permissions, data accuracy and device compatibility. Agree on acceptance requirements and prepare the rollout.",
      },
      {
        title: "Training and Adoption",
        text: "Help staff understand the new workflow and identify any practical changes needed for day-to-day use.",
      },
      {
        title: "Ongoing Optimization",
        text: "Review feedback after implementation and discuss maintenance, enhancements and support under the agreed project terms.",
      },
    ],
  },
  why: {
    title: "Why Work with Macro Solution Ltd?",
    paragraphs: [
      "Choosing a development company means considering more than features and price. You need a team that understands implementation, the effect on staff and the practical demands of ongoing operation. Our Mauritius-based team brings together business software, custom development and IT infrastructure expertise, which can be useful when a project touches several parts of the organisation.",
    ],
    points: [
      "18+ years of experience in business technology.",
      "Custom development and established PRIMUS products under one technology partner.",
      "Requirements-led planning with solutions suited to the project's scope.",
      "Implementation, training and post-launch assistance based on agreed arrangements.",
      "A Port Louis office for discussing business needs and product demonstrations.",
    ],
    closing: {
      before: "",
      aboutLabel: "Learn more about Macro Solution Ltd",
      middle: " or explore our ",
      servicesLabel: "complete IT and software services",
      after: ".",
    },
  },
  faq: {
    kicker: "FAQ",
    title: "Frequently Asked Questions",
    items: [
      {
        question: "What does a software development company in Port Louis do?",
        answer:
          "It helps businesses plan, build, integrate and maintain software. Macro Solution offers custom applications, web and mobile development, ERP, PRIMUS business software, cloud and IT infrastructure services. The right solution depends on your workflows, users and existing systems.",
      },
      {
        question: "How much does custom software development cost in Mauritius?",
        answer:
          "Cost depends on the number of features, user roles, integrations, data migration, security needs and development effort. Macro Solution can discuss your requirements and prepare a project-specific estimate. A product configuration may require less custom development than an entirely new application.",
      },
      {
        question: "How long does a software development project take?",
        answer:
          "A simple application may take several weeks, while a larger integrated platform can take several months or longer. A reliable timeline requires an agreed scope, testing plan and clear dependencies. We recommend launching in phases when that helps your team adopt the system.",
      },
      {
        question: "Can Macro Solution integrate software with our current systems?",
        answer:
          "Integration can be assessed during discovery, including available APIs, existing databases, accounting systems and payment platforms. Feasibility depends on the third-party system, access permissions, documentation and security requirements.",
      },
      {
        question: "Does Macro Solution provide payroll and HR software for Mauritius?",
        answer:
          "Yes. PRIMUS HRMS supports payroll, employee records, leave, attendance, payslips and reporting for Mauritian businesses. Discuss your current payroll requirements and relevant statutory updates with the team before implementation.",
      },
      {
        question: "Can the software support English and French interfaces?",
        answer:
          "Language requirements can be discussed during discovery. If your staff or customers need both English and French, include those languages in the project scope and arrange translation and testing before launch.",
      },
      {
        question: "Is support available after launch?",
        answer:
          "Implementation, training and ongoing assistance can form part of the agreed delivery and support plan. Confirm response times, maintenance scope, update responsibilities and commercial terms before the project begins.",
      },
      {
        question: "How can we contact Macro Solution in Port Louis?",
        answer:
          "Contact Macro Solution Ltd at 9th Floor, Astor Court, Block B, Lislet Geoffrey St, Port Louis, Mauritius. Call +230 57680 610 or email info@macrosolution.mu to discuss a project or request a PRIMUS demonstration.",
      },
    ],
  },
  contact: {
    kicker: "Get in touch",
    title: "Discuss Your Next Software Project in Port Louis",
    text: "Share your current workflows, the problems you want to solve and the timeline you have in mind. Whether you need a PRIMUS demonstration, a custom application or an assessment of your existing systems, the Macro Solution team can help you identify the next step.",
    primary: "Send an enquiry",
    email: "Email us",
    officeTitle: "Macro Solution Ltd",
    formSource: "Port Louis landing page",
  },
};

// French version (same shape as `en`).
const fr: LocalLandingContent = {
  seo: {
    title: "Société de développement logiciel à Port-Louis | Macro Solution",
    description:
      "Macro Solution développe des logiciels sur mesure, applications web et mobiles, ERP, PRIMUS HRMS, POS et solutions cloud pour les entreprises de Port-Louis.",
    imageAlt: "Société de développement logiciel à Port-Louis, Maurice - Macro Solution",
  },
  serviceName: "Développement de logiciels à Port-Louis",
  breadcrumb: { home: "Accueil", services: "Services", current: "Développement de logiciels à Port-Louis" },
  hero: {
    kicker: "Port-Louis \u00b7 Maurice",
    title: "Société de développement logiciel à Port-Louis, Maurice",
    text: "Macro Solution Ltd aide les organisations à se doter de logiciels pratiques, adaptés à leur façon de travailler. Des portails clients et applications mobiles à l'ERP, PRIMUS HRMS, au POS et à la gestion des stocks, nous vous aidons à relier vos processus métier, à faciliter l'accès à l'information et à réduire les tâches manuelles inutiles.",
    primary: "Parlons de votre projet logiciel",
    call: "Appelez le +230 57680 610",
    note: "Équipe technologique basée à Maurice \u00b7 Plus de 18 ans d'expérience \u00b7 Bureau à Port-Louis",
  },
  intro: {
    title: "Un logiciel conçu autour de votre activité, et non l'inverse",
    paragraphs: [
      "Les entreprises établies à Port-Louis doivent souvent coordonner clients, fournisseurs, équipes financières, personnel d'entrepôt et direction. Lorsque ces équipes utilisent des tableurs séparés et des applications non connectées, une simple commande peut se transformer en une suite de vérifications, d'e-mails et de saisies manuelles répétés. Un système bien conçu comble ces lacunes par un processus cohérent et permet de mieux suivre l'état de chaque transaction.",
      "Chez Macro Solution, notre point de départ est votre objectif métier. Nous examinons avec vous ce qui doit changer, qui utilisera le système et quels outils sont déjà en place. Une nouvelle application n'est pas toujours la meilleure réponse : pour certaines organisations, paramétrer un produit existant ou intégrer les bons systèmes offre un meilleur rapport qualité-prix. Pour d'autres, un développement sur mesure s'impose, car leurs processus sont spécifiques.",
      "En tant que société de développement logiciel basée à Maurice, nous accompagnons les organisations qui envisagent une transformation numérique, remplacent des outils vieillissants ou lancent de nouveaux services. L'objectif est de fournir une technologie simple à exploiter, à maintenir et à faire évoluer au gré de vos besoins.",
    ],
    aside: {
      title: "Par où commencer",
      items: [
        "Listez les tâches que votre équipe répète manuellement.",
        "Identifiez les informations difficiles à retrouver.",
        "Choisissez un ou deux processus à améliorer en priorité.",
        "Définissez les utilisateurs, validations et intégrations nécessaires.",
      ],
      text: "Apportez ces éléments lors de l'échange sur votre projet afin que l'équipe puisse vous recommander un périmètre adapté.",
      link: { label: "Parlons de vos besoins", href: "#contact" },
    },
  },
  services: {
    kicker: "Nos services",
    title: "Développement logiciel et services informatiques à Port-Louis",
    intro:
      "Choisissez un service individuel ou planifiez une solution métier intégrée. Les fonctionnalités, intégrations tierces et modalités de livraison sont définies lors de la phase de découverte.",
    tiles: [
      {
        title: "Développement de logiciels sur mesure",
        text: "Développez des applications adaptées aux validations opérationnelles, au service client, aux dossiers internes et au reporting de gestion. Les rôles utilisateurs et les processus peuvent être conçus selon les responsabilités au sein de votre organisation, plutôt que d'obliger le personnel à contourner une application inadaptée.",
        link: { label: "Développement de logiciels sur mesure", href: "/services/custom-software-development" },
      },
      {
        title: "Développement d'applications web",
        text: "Rendez vos outils métier accessibles depuis un navigateur. Portails clients, plateformes de réservation et tableaux de bord internes peuvent offrir un accès numérique cohérent sur tous les appareils. Nous tenons compte des performances, de l'ergonomie, des droits d'accès et de la maintenance de l'application après sa mise en service.",
        link: { label: "Services d'applications web", href: "/services/web-application-development" },
      },
      {
        title: "Développement d'applications mobiles",
        text: "Accompagnez les équipes qui travaillent hors du bureau et les clients qui privilégient leur téléphone. Selon le projet, une application peut aider à gérer les commandes, collecter des informations sur le terrain, envoyer des notifications ou simplifier des processus existants.",
        link: { label: "Services d'applications mobiles", href: "/services/mobile-application-development" },
      },
      {
        title: "Solutions logicielles ERP",
        text: "Réunissez achats, ventes, stocks, finance et reporting opérationnel dans un environnement mieux connecté. La mise en place d'un ERP aide les organisations à établir des données et des procédures communes, avec un paramétrage guidé par les besoins de leurs différents services.",
        link: { label: "Progiciel de gestion intégré (ERP)", href: "/services/enterprise-resource-planning" },
      },
      {
        title: "Cloud et gestion documentaire",
        text: "Déterminez l'environnement d'hébergement, les dispositifs de sauvegarde et l'accès aux documents les mieux adaptés à votre entreprise. Un système de gestion documentaire facilite le classement et la recherche des dossiers tout en respectant les droits d'accès importants pour votre organisation.",
        link: { label: "Cloud et gestion documentaire", href: "/services/cloud-document-management" },
      },
      {
        title: "Sécurité informatique, matériel et réseaux",
        text: "Une application métier a besoin d'une infrastructure fiable. Macro Solution fournit également des services de sécurité informatique, de matériel et de réseaux. Les besoins tels que le contrôle d'accès, la sauvegarde, la connectivité et la reprise après incident doivent figurer dans le plan du projet.",
        link: { label: "Infrastructure et sécurité informatiques", href: "/services/it-security-hardware-networks" },
      },
    ],
  },
  primus: {
    kicker: "Produits PRIMUS",
    title: "Logiciels de gestion PRIMUS pour les organisations mauriciennes",
    text: "Toutes les entreprises n'ont pas besoin de faire développer une application de A à Z. Macro Solution propose la gamme de produits PRIMUS pour les besoins opérationnels essentiels. Lors d'une démonstration, vous pouvez découvrir les fonctionnalités pertinentes et voir comment chaque produit pourrait être paramétré pour votre organisation.",
    tiles: [
      {
        title: "PRIMUS HRMS Mauritius",
        text: "Gérez la paie, les dossiers du personnel, les congés, les heures supplémentaires, les présences et le libre-service employé dans un environnement partagé. La solution de paie prend en charge les calculs et déclarations réglementaires mauriciens ; le paramétrage spécifique est à examiner pour votre organisation.",
        link: { label: "Logiciel de paie et RH", href: "/services/payroll-hr-software" },
      },
      {
        title: "PRIMUS POS Mauritius",
        text: "Gérez les transactions de vente au détail, la facturation, les rapports de ventes et le contrôle des stocks, dans un seul point de vente ou plusieurs magasins. Un processus d'encaissement fiable aide vos vendeurs et responsables à travailler avec des informations produits et transactions plus cohérentes.",
        link: { label: "Logiciel de point de vente", href: "/services/pos" },
      },
      {
        title: "PRIMUS Stock & Inventory",
        text: "Consultez les niveaux de stock, les achats, les transferts et les valorisations sur l'ensemble de vos sites. Pour les organisations qui gèrent des marchandises, une information plus claire sur les stocks favorise une meilleure planification du réapprovisionnement et aide le personnel à analyser les écarts.",
        link: { label: "Découvrir les produits PRIMUS", href: "/products" },
      },
    ],
    cta: "Demander une démo PRIMUS",
  },
  industries: {
    kicker: "Secteurs",
    title: "Des technologies pour les entreprises de Port-Louis",
    intro:
      "Découvrez des exemples de processus métier à aborder avec notre équipe. La meilleure approche dépend de votre secteur, de vos outils existants et de vos priorités opérationnelles.",
    tiles: [
      {
        title: "Commerce de gros et distribution",
        text: "Reliez commandes clients, demandes d'achat, fiches fournisseurs et stocks d'entrepôt. Appuyez-vous sur des règles de validation et des rapports pour suivre l'avancement des commandes sans multiplier les appels ni les tableurs séparés.",
      },
      {
        title: "Logistique et transport",
        text: "Planifiez les expéditions, les mises à jour de livraison et la gestion des incidents. Un portail peut aider le personnel à coordonner les opérations de transport, et des intégrations peuvent être étudiées lorsque des données de localisation ou d'expédition sont disponibles.",
      },
      {
        title: "Services financiers et professionnels",
        text: "Organisez les dossiers clients, les demandes de documents, les files de révision et les validations internes. Les exigences de sécurité, d'accès aux données, de traçabilité et de conservation doivent être définies avant le début du développement.",
      },
      {
        title: "Commerce de détail et e-commerce",
        text: "Reliez les demandes et commandes des clients aux données produits, aux ventes et aux stocks. Abordez les processus POS et de gestion des stocks en même temps que les besoins liés à une boutique en ligne ou aux comptes clients.",
      },
      {
        title: "Hôtellerie et entreprises de services",
        text: "Coordonnez les demandes de réservation, les rendez-vous, la communication client et les rapports opérationnels. Concevez le processus autour du personnel qui assure la prestation de service au quotidien.",
      },
      {
        title: "PME en croissance",
        text: "Commencez par le processus le plus chronophage plutôt que d'introduire trop de changements à la fois. Une approche progressive aide votre personnel à s'approprier le nouveau système et à recueillir des retours avant de l'étendre.",
      },
    ],
  },
  planning: {
    title: "Intégration, sécurité et planification des données",
    paragraphs: [
      "Lors du remplacement d'un système existant, le logiciel lui-même ne représente qu'une partie du projet. Les fichiers clients, listes de produits, informations sur le personnel et historiques financiers peuvent devoir être migrés ou rester accessibles. Nous recommandons d'identifier tôt les responsables des données, les besoins de migration et les contrôles de validation, afin que le plan tienne compte des responsabilités techniques comme métier.",
      "Des connexions API peuvent être étudiées avec les logiciels comptables, les passerelles de paiement et d'autres plateformes lorsque c'est possible. L'intégration dépend de la documentation disponible, des méthodes d'authentification, des conditions d'accès commerciales et de la qualité des données existantes. Les nouveaux systèmes doivent également prévoir des droits d'accès appropriés, des procédures de reprise et les obligations de l'organisation en matière de protection des données.",
      "Pour les entreprises dont les utilisateurs parlent anglais et français, les besoins linguistiques peuvent être intégrés dès la phase de découverte. S'accorder sur les traductions, la mise en page des écrans et les critères de recette avant la mise en œuvre permet d'éviter des reprises inutiles.",
    ],
    aside: {
      title: "Questions à régler avant le développement",
      items: [
        "Quels employés et clients doivent avoir accès au système ?",
        "Quels systèmes actuels doivent rester connectés ?",
        "Quelles données faut-il importer, protéger ou conserver ?",
        "Quels rapports et validations sont indispensables ?",
        "Qui assurera la maintenance du système après sa mise en service ?",
      ],
    },
  },
  process: {
    kicker: "Notre démarche",
    title: "Notre processus de développement logiciel",
    intro:
      "Un plan de livraison clair aide votre organisation à prendre des décisions éclairées à chaque étape. Les fonctionnalités, coûts, jalons et responsabilités de support doivent être convenus avant la mise en œuvre.",
    stepLabel: "Étape",
    steps: [
      {
        title: "Découverte et analyse des besoins",
        text: "Échange sur vos objectifs, vos systèmes existants, vos utilisateurs et vos défis opérationnels. Identification des processus que le logiciel doit améliorer.",
      },
      {
        title: "Conception de la solution",
        text: "Définition du périmètre, de l'architecture, des phases de livraison et des besoins d'intégration. Nous évaluons si PRIMUS ou une application sur mesure est la solution la plus adaptée.",
      },
      {
        title: "Design et développement",
        text: "Conception des écrans et des processus selon les besoins des utilisateurs, puis développement et paramétrage des fonctionnalités convenues, avec des points d'avancement réguliers.",
      },
      {
        title: "Tests et mise en service",
        text: "Vérification des fonctionnalités, des droits d'accès, de l'exactitude des données et de la compatibilité avec les appareils. Validation des critères de recette et préparation du déploiement.",
      },
      {
        title: "Formation et adoption",
        text: "Accompagnement du personnel dans la prise en main du nouveau processus et identification des ajustements pratiques nécessaires au quotidien.",
      },
      {
        title: "Optimisation continue",
        text: "Analyse des retours après la mise en œuvre et échanges sur la maintenance, les évolutions et le support, selon les conditions convenues du projet.",
      },
    ],
  },
  why: {
    title: "Pourquoi travailler avec Macro Solution Ltd ?",
    paragraphs: [
      "Choisir une société de développement ne se résume pas aux fonctionnalités et au prix. Il vous faut une équipe qui comprend la mise en œuvre, l'impact sur le personnel et les exigences concrètes de l'exploitation au quotidien. Notre équipe basée à Maurice réunit des compétences en logiciels de gestion, en développement sur mesure et en infrastructure informatique, un atout lorsqu'un projet touche plusieurs services de l'organisation.",
    ],
    points: [
      "Plus de 18 ans d'expérience dans les technologies pour les entreprises.",
      "Développement sur mesure et produits PRIMUS éprouvés auprès d'un même partenaire technologique.",
      "Une planification fondée sur vos besoins, avec des solutions adaptées au périmètre du projet.",
      "Mise en œuvre, formation et assistance après la mise en service selon les modalités convenues.",
      "Un bureau à Port-Louis pour échanger sur vos besoins et assister à des démonstrations de produits.",
    ],
    closing: {
      before: "",
      aboutLabel: "En savoir plus sur Macro Solution Ltd",
      middle: " ou découvrir l'ensemble de nos ",
      servicesLabel: "services informatiques et logiciels",
      after: ".",
    },
  },
  faq: {
    kicker: "FAQ",
    title: "Questions fréquentes",
    items: [
      {
        question: "Que fait une société de développement logiciel à Port-Louis ?",
        answer:
          "Elle aide les entreprises à planifier, développer, intégrer et maintenir des logiciels. Macro Solution propose des applications sur mesure, le développement web et mobile, l'ERP, les logiciels de gestion PRIMUS, ainsi que des services cloud et d'infrastructure informatique. La solution adaptée dépend de vos processus, de vos utilisateurs et de vos systèmes existants.",
      },
      {
        question: "Combien coûte le développement d'un logiciel sur mesure à Maurice ?",
        answer:
          "Le coût dépend du nombre de fonctionnalités, des rôles utilisateurs, des intégrations, de la migration des données, des besoins de sécurité et de l'effort de développement. Macro Solution peut étudier vos besoins et préparer une estimation propre à votre projet. Le paramétrage d'un produit peut nécessiter moins de développement spécifique qu'une application entièrement nouvelle.",
      },
      {
        question: "Combien de temps dure un projet de développement logiciel ?",
        answer:
          "Une application simple peut prendre plusieurs semaines, tandis qu'une plateforme intégrée plus importante peut demander plusieurs mois, voire davantage. Un calendrier fiable suppose un périmètre convenu, un plan de tests et des dépendances clairement identifiées. Nous recommandons un lancement par phases lorsque cela facilite l'adoption du système par votre équipe.",
      },
      {
        question: "Macro Solution peut-elle intégrer le logiciel à nos systèmes actuels ?",
        answer:
          "L'intégration peut être évaluée lors de la phase de découverte, notamment les API disponibles, les bases de données existantes, les logiciels comptables et les plateformes de paiement. Sa faisabilité dépend du système tiers, des droits d'accès, de la documentation et des exigences de sécurité.",
      },
      {
        question: "Macro Solution propose-t-elle un logiciel de paie et RH pour Maurice ?",
        answer:
          "Oui. PRIMUS HRMS prend en charge la paie, les dossiers du personnel, les congés, les présences, les bulletins de paie et le reporting pour les entreprises mauriciennes. Échangez avec l'équipe sur vos besoins actuels en matière de paie et sur les évolutions réglementaires pertinentes avant la mise en œuvre.",
      },
      {
        question: "Le logiciel peut-il proposer des interfaces en anglais et en français ?",
        answer:
          "Les besoins linguistiques peuvent être abordés lors de la phase de découverte. Si votre personnel ou vos clients ont besoin de l'anglais et du français, intégrez ces langues dans le périmètre du projet et prévoyez la traduction et les tests avant la mise en service.",
      },
      {
        question: "Un support est-il disponible après la mise en service ?",
        answer:
          "La mise en œuvre, la formation et l'assistance continue peuvent faire partie du plan de livraison et de support convenu. Confirmez les délais de réponse, le périmètre de maintenance, les responsabilités de mise à jour et les conditions commerciales avant le démarrage du projet.",
      },
      {
        question: "Comment contacter Macro Solution à Port-Louis ?",
        answer:
          "Contactez Macro Solution Ltd au 9e étage, Astor Court, Bloc B, Lislet Geoffrey St, Port-Louis, Maurice. Appelez le +230 57680 610 ou écrivez à info@macrosolution.mu pour parler d'un projet ou demander une démonstration PRIMUS.",
      },
    ],
  },
  contact: {
    kicker: "Contactez-nous",
    title: "Parlons de votre prochain projet logiciel à Port-Louis",
    text: "Présentez-nous vos processus actuels, les problèmes que vous souhaitez résoudre et le calendrier envisagé. Que vous ayez besoin d'une démonstration PRIMUS, d'une application sur mesure ou d'une évaluation de vos systèmes existants, l'équipe Macro Solution peut vous aider à définir la prochaine étape.",
    primary: "Envoyer une demande",
    email: "Écrivez-nous",
    officeTitle: "Macro Solution Ltd",
    formSource: "Port Louis landing page",
  },
};

export const portLouisPage: LocalLandingPage = {
  path: "/custom-software-development-port-louis",
  city: "Port Louis",
  en,
  fr,
};
