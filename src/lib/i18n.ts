export type Locale = "pt" | "en";

export const locales: Locale[] = ["pt", "en"];

export const sections = [
  "sobre",
  "experiencia",
  "competencias",
  "projetos",
  "formacao",
  "contato",
] as const;

export type Section = (typeof sections)[number];

export const dictionary = {
  pt: {
    siteTitle: "Douglas Barbosa | Portfólio Profissional",
    siteDescription:
      "Liderança operacional, gestão de facilities e tecnologia aplicada. Mais de 13 anos construindo operações eficientes e resultados consistentes.",
    navigation: [
      { label: "Sobre", href: "sobre" },
      { label: "Experiência", href: "experiencia" },
      { label: "Competências", href: "competencias" },
      { label: "Projetos", href: "projetos" },
      { label: "Formação", href: "formacao" },
      { label: "Contato", href: "contato" },
    ],
    languageLabel: "EN",
    languageHref: "en",
    home: {
      availability: "Aberto a novas oportunidades",
      eyebrow: "LIDERANÇA · OPERAÇÕES · TECNOLOGIA",
      title: "Transformando operações em resultados consistentes.",
      description:
        "Mais de 13 anos liderando equipes, gerindo contratos e otimizando operações de facilities e manutenção predial. Combino experiência prática de campo com visão de processos e tecnologia para entregar eficiência, qualidade e redução de custos.",
      primary: "Conheça minha trajetória",
      secondary: "Ver projetos",
      scroll: "ROLE PARA EXPLORAR",
      profileLabel: "PERFIL PROFISSIONAL",
      profileAreas: ["Gestão", "Operações", "Tecnologia"],
      profileFooter: "BRASIL · CONEXÕES GLOBAIS",
      experienceTag: "13+ anos de experiência",
      technologyTag: "Mentalidade digital",
      expertiseEyebrow: "ÁREAS DE ATUAÇÃO",
      expertiseTitle: "Experiência que conecta gestão, operação e tecnologia.",
      expertiseDescription:
        "Atuação sólida em liderança de equipes multidisciplinares, gestão de contratos, indicadores de desempenho e aplicação de soluções digitais para melhorar produtividade e padronização.",
      areas: [
        {
          number: "01",
          title: "Gestão operacional",
          description:
            "Liderança de equipes, gestão de contratos, monitoramento de KPIs e SLAs, controle de custos e melhoria contínua com foco em resultados.",
          tags: ["Liderança", "KPIs & SLAs", "Processos"],
        },
        {
          number: "02",
          title: "Gestão de facilities",
          description:
            "Gestão completa de manutenção predial, infraestrutura, rotinas operacionais e interface com stakeholders em múltiplas unidades.",
          tags: ["Manutenção", "Infraestrutura", "Contratos"],
        },
        {
          number: "03",
          title: "Tecnologia e automação",
          description:
            "Desenvolvimento de aplicações e automações para padronizar processos, aumentar produtividade e resolver desafios reais da operação.",
          tags: ["JavaScript", "Python", "Automação"],
        },
      ],
      approachEyebrow: "MINHA ABORDAGEM",
      approachTitle: "Uma trajetória construída na prática e nos resultados.",
      approachDescription:
        "Gestão e tecnologia não são caminhos separados. Quando combinadas, simplificam processos, melhoram decisões e elevam o desempenho das operações. É exatamente isso que faço no dia a dia.",
      stats: [
        { label: "Trajetória profissional", value: "13+ anos" },
        { label: "Liderança de equipes", value: "Até 20 colaboradores" },
        { label: "Experiência empreendedora", value: "10+ anos" },
      ],
      contactEyebrow: "VAMOS CONVERSAR",
      contactTitle: "Pronto para contribuir com operações de alto desempenho.",
      contactDescription:
        "Aberto a oportunidades em gestão operacional, facilities, liderança de equipes e projetos que integrem tecnologia à operação.",
      contactButton: "Entre em contato",
    },
    pages: {
      sobre: {
        eyebrow: "PERFIL PROFISSIONAL",
        title: "Sobre mim",
        intro:
          "Profissional com mais de 13 anos de experiência em gestão operacional, manutenção predial e facilities, com sólida atuação na liderança de equipes multidisciplinares e gestão de contratos.",
        paragraphs: [
          "Minha trajetória foi construída no campo: liderando equipes próprias e terceirizadas, acompanhando cronogramas, controlando produtividade, garantindo qualidade e segurança, e resolvendo ocorrências no dia a dia da operação.",
          "Como empreendedor, conduzi por mais de uma década a operação completa de uma empresa de serviços, cuidando de clientes, contratos, equipes, finanças e resultados. Essa experiência me deu visão 360° de negócio e responsabilidade real pelos números.",
          "Paralelamente, venho aprofundando conhecimentos em tecnologia e desenvolvimento de software, aplicando automação e soluções digitais para padronizar processos e aumentar a eficiência operacional.",
          "Meu posicionamento é claro: unir experiência prática de gestão com mentalidade digital para entregar operações mais organizadas, eficientes e sustentáveis.",
        ],
        highlightsTitle: "O que me diferencia",
        highlights: [
          "Liderança de equipes multidisciplinares com foco em produtividade e qualidade.",
          "Gestão de contratos e cumprimento rigoroso de SLAs.",
          "Experiência empreendedora com responsabilidade total por resultados.",
          "Visão integrada de pessoas, processos, custos e tecnologia.",
          "Capacidade de implementar melhorias que reduzem retrabalho e custos.",
        ],
      },
      experiencia: {
        eyebrow: "TRAJETÓRIA PROFISSIONAL",
        title: "Experiência profissional",
        intro:
          "Mais de 13 anos construindo resultados em gestão operacional, facilities e liderança de equipes — do empreendedorismo à supervisão de contratos de grande porte.",
        jobs: [
          {
            company: "Beuvali Engenharia",
            role: "Encarregado de Obras",
            period: "Julho de 2026 – Atual",
            description:
              "Responsável pela gestão e acompanhamento das atividades no canteiro de obras, liderando equipes próprias e terceirizadas.",
            achievements: [
              "Distribuição e acompanhamento das frentes de trabalho com controle de produtividade e cronograma.",
              "Conferência da execução dos serviços conforme projetos e especificações técnicas.",
              "Controle e solicitação de materiais, além do acompanhamento de qualidade, segurança e organização do canteiro.",
              "Interface direta entre equipes de campo, profissionais terceirizados e gestão da obra, solucionando ocorrências e garantindo cumprimento de prazos e padrões.",
            ],
          },
          {
            company: "EQS Engenharia",
            role: "Supervisor Operacional",
            period: "Março de 2025 – Março de 2026",
            description:
              "Gestão de equipes multidisciplinares de manutenção predial, com até 20 colaboradores, garantindo o cumprimento de SLAs contratuais.",
            achievements: [
              "Planejamento e supervisão de atividades técnicas nas áreas elétrica, hidráulica, civil e correlatas.",
              "Monitoramento de KPIs de produtividade, qualidade e SLA, com atuação rápida sobre desvios.",
              "Implementação de melhorias operacionais que reduziram retrabalho e geraram redução de custos.",
              "Gestão estratégica de materiais, elaboração de relatórios técnicos e interface com gestores, engenheiros fiscais e stakeholders.",
              "Padronização de processos e organização das rotinas operacionais em múltiplas unidades.",
            ],
          },
          {
            company: "Novo Padrão Services",
            role: "Proprietário e Gerente de Operações",
            period: "Junho de 2013 – Janeiro de 2024",
            description:
              "Gestão completa da operação da empresa (comercial, operacional e administrativa), com foco em rentabilidade e crescimento sustentável.",
            achievements: [
              "Prospecção, negociação e gestão de contratos de manutenção predial.",
              "Liderança e desenvolvimento de equipes técnicas e prestadores de serviço.",
              "Planejamento e execução de serviços de manutenção preventiva e corretiva.",
              "Controle financeiro completo: fluxo de caixa, contas a pagar e receber, compras e gestão de insumos.",
              "Elaboração de orçamentos, laudos técnicos e ordens de serviço.",
              "Atuação direta na fidelização de clientes e continuidade de contratos, garantindo recorrência de receita.",
            ],
          },
        ],
        note: "",
      },
      competencias: {
        eyebrow: "CONHECIMENTOS E HABILIDADES",
        title: "Competências",
        intro:
          "Competências desenvolvidas na prática da gestão operacional e no desenvolvimento de soluções digitais.",
        groups: [
          {
            title: "Gestão e liderança",
            items: [
              "Liderança de equipes multidisciplinares",
              "Gestão de contratos e terceiros",
              "Planejamento e controle operacional",
              "Indicadores de desempenho (KPIs e SLAs)",
              "Gestão de custos e recursos",
              "Melhoria contínua e padronização",
              "Relatórios gerenciais e pareceres técnicos",
              "Resolução de problemas operacionais",
            ],
          },
          {
            title: "Facilities e operações",
            items: [
              "Manutenção predial (elétrica, hidráulica e civil)",
              "Gestão de infraestrutura e rotinas",
              "Controle de qualidade e segurança",
              "Gestão de materiais, ferramentas e EPIs",
              "Acompanhamento de cronogramas e produtividade",
              "Interface com stakeholders e fiscais",
            ],
          },
          {
            title: "Tecnologia e automação",
            items: [
              "Automação de processos operacionais e administrativos",
              "HTML, CSS, JavaScript e Python",
              "Django (nível inicial)",
              "Desenvolvimento de aplicações e ferramentas internas",
              "Soluções digitais para controle e produtividade",
              "Pacote Office — Intermediário",
            ],
          },
        ],
      },
      projetos: {
        eyebrow: "PORTFÓLIO DE PROJETOS",
        title: "Projetos e iniciativas",
        intro:
          "Iniciativas que unem experiência operacional com soluções digitais para gerar eficiência e valor.",
        projects: [
          {
            name: "Novo Padrão Services",
            category: "Gestão de serviços e facilities",
            status: "Operação consolidada (2013–2024)",
            description:
              "Empresa de prestação de serviços de manutenção predial e facilities. Gestão completa da operação, contratos, equipes e resultados financeiros por mais de uma década.",
            tags: ["Facilities", "Manutenção", "Gestão de Contratos"],
          },
          {
            name: "Tech By Code",
            category: "Tecnologia e desenvolvimento",
            status: "Em desenvolvimento",
            description:
              "Frente de desenvolvimento de soluções digitais, automações e sistemas para otimizar processos operacionais e atender necessidades reais de negócio.",
            tags: ["Automação", "Desenvolvimento", "Produtividade"],
          },
          {
            name: "Portfólio profissional",
            category: "Desenvolvimento web",
            status: "Em evolução",
            description:
              "Site profissional bilíngue construído com Next.js, React, TypeScript e Tailwind CSS, apresentando trajetória, competências e projetos.",
            tags: ["Next.js", "TypeScript", "React"],
          },
        ],
        note:
          "Projetos serão complementados com demonstrações, resultados e repositórios conforme evolução.",
      },
      formacao: {
        eyebrow: "FORMAÇÃO E DESENVOLVIMENTO",
        title: "Aprendizado contínuo",
        intro:
          "Formação complementar sólida em liderança, programação e manutenção predial, com foco atual em aprofundamento em tecnologia e desenvolvimento de software.",
        groups: [
          {
            title: "Formação acadêmica",
            items: [
              "Bacharelado em Ciências da Computação – Unisagrado (trancado)",
            ],
          },
          {
            title: "Cursos complementares",
            items: [
              "Desenvolvimento e Programação – 1.059h",
              "Manutenção Predial – 350h",
              "Liderança e Gestão – 120h",
              "Auxiliar Administrativo – Senac – 160h",
            ],
          },
          {
            title: "Estudos em tecnologia",
            items: [
              "JavaScript e desenvolvimento web",
              "Python e Django",
              "Automação de processos",
              "Ferramentas internas e aplicações web",
            ],
          },
        ],
        note: "",
      },
      contato: {
        eyebrow: "CONTATO PROFISSIONAL",
        title: "Vamos conversar?",
        intro:
          "Aberto a oportunidades em gestão operacional, facilities, liderança de equipes e projetos que integrem tecnologia à operação.",
        emailLabel: "E-mail",
        emailValue: "douglas.barbosa.pro@gmail.com",
        linkedinLabel: "LinkedIn",
        linkedinValue: "linkedin.com/in/seu-perfil", // atualize com o link real
        githubLabel: "GitHub",
        githubValue: "github.com/seu-usuario", // atualize se tiver
        note: "Telefone: (14) 99198-0130 · Bauru/SP",
      },
    },
    footer: "Construído com propósito, estratégia e tecnologia.",
    copyright: "Todos os direitos reservados.",
  },

  en: {
    siteTitle: "Douglas Barbosa | Professional Portfolio",
    siteDescription:
      "Operational leadership, facilities management and applied technology. Over 13 years building efficient operations and consistent results.",
    navigation: [
      { label: "About", href: "sobre" },
      { label: "Experience", href: "experiencia" },
      { label: "Skills", href: "competencias" },
      { label: "Projects", href: "projetos" },
      { label: "Education", href: "formacao" },
      { label: "Contact", href: "contato" },
    ],
    languageLabel: "PT",
    languageHref: "pt",
    home: {
      availability: "Open to new opportunities",
      eyebrow: "LEADERSHIP · OPERATIONS · TECHNOLOGY",
      title: "Turning operations into consistent results.",
      description:
        "Over 13 years leading teams, managing contracts and optimizing facilities and building maintenance operations. I combine hands-on field experience with process vision and technology to deliver efficiency, quality and cost reduction.",
      primary: "Explore my background",
      secondary: "View projects",
      scroll: "SCROLL TO EXPLORE",
      profileLabel: "PROFESSIONAL PROFILE",
      profileAreas: ["Management", "Operations", "Technology"],
      profileFooter: "BRAZIL · GLOBAL CONNECTIONS",
      experienceTag: "13+ years of experience",
      technologyTag: "Digital mindset",
      expertiseEyebrow: "AREAS OF EXPERTISE",
      expertiseTitle: "Experience connecting management, operations and technology.",
      expertiseDescription:
        "Solid track record in leading multidisciplinary teams, contract management, performance indicators and applying digital solutions to improve productivity and standardization.",
      areas: [
        {
          number: "01",
          title: "Operations management",
          description:
            "Team leadership, contract management, KPI and SLA monitoring, cost control and continuous improvement focused on results.",
          tags: ["Leadership", "KPIs & SLAs", "Processes"],
        },
        {
          number: "02",
          title: "Facilities management",
          description:
            "Full management of building maintenance, infrastructure, operational routines and stakeholder interface across multiple sites.",
          tags: ["Maintenance", "Infrastructure", "Contracts"],
        },
        {
          number: "03",
          title: "Technology and automation",
          description:
            "Development of applications and automations to standardize processes, increase productivity and solve real operational challenges.",
          tags: ["JavaScript", "Python", "Automation"],
        },
      ],
      approachEyebrow: "MY APPROACH",
      approachTitle: "A career built on practice and results.",
      approachDescription:
        "Management and technology are not separate paths. Combined, they simplify processes, improve decisions and raise operational performance. That is exactly what I deliver every day.",
      stats: [
        { label: "Professional experience", value: "13+ years" },
        { label: "Team leadership", value: "Up to 20 employees" },
        { label: "Entrepreneurial experience", value: "10+ years" },
      ],
      contactEyebrow: "LET'S CONNECT",
      contactTitle: "Ready to contribute to high-performance operations.",
      contactDescription:
        "Open to opportunities in operations management, facilities, team leadership and projects that integrate technology into operations.",
      contactButton: "Get in touch",
    },
    pages: {
      sobre: {
        eyebrow: "PROFESSIONAL PROFILE",
        title: "About me",
        intro:
          "Professional with over 13 years of experience in operations management, building maintenance and facilities, with solid track record in leading multidisciplinary teams and managing contracts.",
        paragraphs: [
          "My career was built in the field: leading internal and outsourced teams, tracking schedules, controlling productivity, ensuring quality and safety, and solving day-to-day operational issues.",
          "As an entrepreneur, I ran a service company for over a decade, handling clients, contracts, teams, finances and results. This experience gave me a complete 360° business view and real accountability for the numbers.",
          "In parallel, I have been deepening my knowledge in technology and software development, applying automation and digital solutions to standardize processes and increase operational efficiency.",
          "My positioning is clear: combining hands-on management experience with a digital mindset to deliver more organized, efficient and sustainable operations.",
        ],
        highlightsTitle: "What sets me apart",
        highlights: [
          "Leadership of multidisciplinary teams focused on productivity and quality.",
          "Contract management and strict SLA compliance.",
          "Entrepreneurial experience with full responsibility for results.",
          "Integrated view of people, processes, costs and technology.",
          "Ability to implement improvements that reduce rework and costs.",
        ],
      },
      experiencia: {
        eyebrow: "PROFESSIONAL BACKGROUND",
        title: "Professional experience",
        intro:
          "Over 13 years delivering results in operations management, facilities and team leadership — from entrepreneurship to supervision of large contracts.",
        jobs: [
          {
            company: "Beuvali Engenharia",
            role: "Site Supervisor (Encarregado de Obras)",
            period: "July 2026 – Present",
            description:
              "Responsible for managing and monitoring site activities, leading internal and outsourced teams.",
            achievements: [
              "Distribution and monitoring of work fronts with productivity and schedule control.",
              "Verification of service execution according to projects and technical specifications.",
              "Material control and requests, plus quality, safety and site organization oversight.",
              "Direct interface between field teams, outsourced professionals and project management, solving issues and ensuring deadlines and standards.",
            ],
          },
          {
            company: "EQS Engenharia",
            role: "Operations Supervisor",
            period: "March 2025 – March 2026",
            description:
              "Managed multidisciplinary building maintenance teams of up to 20 employees, ensuring contractual SLA compliance.",
            achievements: [
              "Planning and supervision of technical activities in electrical, hydraulic, civil and related areas.",
              "Monitoring of productivity, quality and SLA KPIs, with quick action on deviations.",
              "Implementation of operational improvements that reduced rework and generated cost savings.",
              "Strategic material management, technical reports and interface with managers, inspecting engineers and stakeholders.",
              "Process standardization and organization of operational routines across multiple units.",
            ],
          },
          {
            company: "Novo Padrão Services",
            role: "Owner and Operations Manager",
            period: "June 2013 – January 2024",
            description:
              "Full management of company operations (commercial, operational and administrative), focused on profitability and sustainable growth.",
            achievements: [
              "Prospecting, negotiation and management of building maintenance contracts.",
              "Leadership and development of technical teams and service providers.",
              "Planning and execution of preventive and corrective maintenance services.",
              "Complete financial control: cash flow, accounts payable and receivable, purchasing and supplies management.",
              "Preparation of budgets, technical reports and work orders.",
              "Direct role in client retention and contract continuity, ensuring recurring revenue.",
            ],
          },
        ],
        note: "",
      },
      competencias: {
        eyebrow: "KNOWLEDGE AND SKILLS",
        title: "Skills",
        intro:
          "Skills developed through hands-on operations management and digital solutions development.",
        groups: [
          {
            title: "Management and leadership",
            items: [
              "Multidisciplinary team leadership",
              "Contract and third-party management",
              "Operational planning and control",
              "Performance indicators (KPIs and SLAs)",
              "Cost and resource management",
              "Continuous improvement and standardization",
              "Management reporting and technical opinions",
              "Operational problem-solving",
            ],
          },
          {
            title: "Facilities and operations",
            items: [
              "Building maintenance (electrical, hydraulic and civil)",
              "Infrastructure and routine management",
              "Quality and safety control",
              "Materials, tools and PPE management",
              "Schedule and productivity tracking",
              "Stakeholder and inspector interface",
            ],
          },
          {
            title: "Technology and automation",
            items: [
              "Operational and administrative process automation",
              "HTML, CSS, JavaScript and Python",
              "Django (beginner level)",
              "Internal tools and application development",
              "Digital solutions for control and productivity",
              "Microsoft Office — Intermediate",
            ],
          },
        ],
      },
      projetos: {
        eyebrow: "PROJECT PORTFOLIO",
        title: "Projects and initiatives",
        intro:
          "Initiatives that combine operational experience with digital solutions to generate efficiency and value.",
        projects: [
          {
            name: "Novo Padrão Services",
            category: "Facilities and service management",
            status: "Consolidated operation (2013–2024)",
            description:
              "Building maintenance and facilities service company. Full management of operations, contracts, teams and financial results for over a decade.",
            tags: ["Facilities", "Maintenance", "Contract Management"],
          },
          {
            name: "Tech By Code",
            category: "Technology and development",
            status: "In development",
            description:
              "Software development initiative focused on digital solutions, automations and systems to optimize operational processes and meet real business needs.",
            tags: ["Automation", "Development", "Productivity"],
          },
          {
            name: "Professional portfolio",
            category: "Web development",
            status: "Evolving",
            description:
              "Bilingual professional website built with Next.js, React, TypeScript and Tailwind CSS, presenting career, skills and projects.",
            tags: ["Next.js", "TypeScript", "React"],
          },
        ],
        note:
          "Projects will be expanded with demonstrations, results and repositories as they evolve.",
      },
      formacao: {
        eyebrow: "EDUCATION AND DEVELOPMENT",
        title: "Continuous learning",
        intro:
          "Solid complementary training in leadership, programming and building maintenance, with current focus on deepening technology and software development knowledge.",
        groups: [
          {
            title: "Academic education",
            items: [
              "Bachelor's in Computer Science – Unisagrado (on hold)",
            ],
          },
          {
            title: "Complementary courses",
            items: [
              "Development and Programming – 1,059h",
              "Building Maintenance – 350h",
              "Leadership and Management – 120h",
              "Administrative Assistant – Senac – 160h",
            ],
          },
          {
            title: "Technology studies",
            items: [
              "JavaScript and web development",
              "Python and Django",
              "Process automation",
              "Internal tools and web applications",
            ],
          },
        ],
        note: "",
      },
      contato: {
        eyebrow: "PROFESSIONAL CONTACT",
        title: "Let's connect.",
        intro:
          "Open to opportunities in operations management, facilities, team leadership and projects that integrate technology into operations.",
        emailLabel: "Email",
        emailValue: "douglas.barbosa.pro@gmail.com",
        linkedinLabel: "LinkedIn",
        linkedinValue: "linkedin.com/in/your-profile", // update with real link
        githubLabel: "GitHub",
        githubValue: "github.com/your-username", // update if available
        note: "Phone: +55 (14) 99198-0130 · Bauru/SP, Brazil",
      },
    },
    footer: "Built with purpose, strategy and technology.",
    copyright: "All rights reserved.",
  },
} as const;