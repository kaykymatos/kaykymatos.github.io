export type Locale = "pt" | "en" | "es";

export const translations = {
  pt: {
    pageTitle: "Kayky – Analista de Sistemas Júnior | Back-end C#",
    metaDescription:
      "Portfólio de Kayky, Analista de Sistemas Júnior na CI&T com foco em desenvolvimento back-end com C# e estudando Inteligência Artificial.",
    header: {
      nav: ["Quem Sou", "Experiência", "Projetos", "Formação", "Habilidades", "Contato"],
      language: "Idioma",
      darkMode: "Ativar modo escuro",
      lightMode: "Ativar modo claro",
      openMenu: "Abrir menu",
      closeMenu: "Fechar menu",
      home: "Kayky Matos - início",
    },
    hero: {
      specialization: "Back-end · C# · .NET · Agentes de IA",
      greeting: "Olá, eu sou",
      description:
        "Analista de Sistemas na CI&T, com foco no desenvolvimento back-end utilizando C# e .NET, com conhecimentos em Inteligência Artificial e criação de agentes com Microsoft Foundry.",
      projects: "Ver projetos",
      contact: "Entrar em contato",
    },
    experience: {
      title: "Experiência Profissional",
      entries: [
        {
          period: "Julho de 2025 - Atual",
          role: "Analista de Sistemas Júnior",
          description:
            "Atuação no desenvolvimento e na manutenção de soluções back-end com C# e .NET, com foco em microsserviços e arquiteturas distribuídas. Implementação de soluções e funcionalidades alinhadas aos requisitos do negócio.",
          achievements: [
            "Desenvolvimento de aplicações back-end, microsserviços e APIs com C# e .NET",
            "Implementação de comunicação assíncrona com RabbitMQ e cache distribuído com Redis",
            "Containerização de aplicações com Docker",
            "Aplicação dos princípios de Clean Architecture e SOLID",
            "Desenvolvimento de testes unitários com xUnit",
            "Versionamento de código com Git",
          ],
        },
        {
          period: "2022 - Julho de 2025",
          role: "Desenvolvedor Full Stack Júnior",
          description:
            "Atuação no desenvolvimento e manutenção de aplicações robustas, garantindo a entrega de soluções eficientes e escaláveis para atender às necessidades dos clientes.",
          achievements: [
            "Implementação de novos recursos no sistema",
            "Otimização de processos e melhoria contínua das aplicações",
          ],
        },
        {
          period: "2021 - 2022",
          role: "Analista de Suporte Técnico",
          description:
            "Responsável por oferecer suporte técnico a clientes, diagnosticando e solucionando problemas relacionados à conectividade de internet e infraestrutura de rede, garantindo a satisfação do cliente e a continuidade dos serviços.",
          achievements: [
            "Redução do tempo médio de resolução de problemas",
            "Melhoria na satisfação dos clientes através de suporte ágil e eficaz",
          ],
        },
      ],
    },
    projects: {
      title: "Projetos",
      entries: [
        {
          description:
            "Projeto criado durante o curso de Análise e Desenvolvimento de Sistemas, utilizando ASP.NET com arquitetura MVC e Bootstrap.",
          demoTitle: "demonstração ao vivo",
          imageAlt: "imagem do projeto",
        },
        {
          description:
            "O SimuleInvest é um simulador de investimentos em Angular que permite ao usuário calcular e visualizar facilmente a evolução de investimentos, inserindo parâmetros como valor inicial, aporte mensal, taxa de juros e duração. A ferramenta, com interface intuitiva, foi implantada na plataforma Render.",
          demoTitle: "demonstração ao vivo",
          imageAlt: "imagem do projeto",
        },
        {
          description:
            "Gerador de documentos comerciais em PDF desenvolvido com arquitetura limpa em .NET. A API valida os dados de entrada, processa cálculos de descontos e taxas e renderiza layouts dinâmicos em memória usando QuestPDF, entregando o arquivo final sem burocracia.",
          demoTitle: "demonstração ao vivo",
          imageAlt: "imagem do projeto",
        },
      ],
      fallbackEntry: {
        description: "Descrição deste projeto em breve.",
        demoTitle: "demonstração ao vivo",
        imageAlt: "imagem do projeto",
      },
      carousel: "carrossel",
      slide: "slide",
      repeat: "repetido",
      previous: "Projeto anterior",
      next: "Próximo projeto",
      visit: "Acessar projeto",
      code: "Código",
    },
    education: {
      title: "Formação Acadêmica",
      entries: [
        {
          title: "Curso técnico de Análise e Desenvolvimento de Sistemas",
          description:
            "Formação abrangente em Análise e Desenvolvimento de Sistemas.",
        },
        {
          title: "Graduação em Análise e Desenvolvimento de Sistemas",
          description:
            "Formação abrangente em Análise e Desenvolvimento de Sistemas.",
        },
      ],
    },
    skills: {
      title: "Habilidades",
      categories: {
        Frontend: "Frontend",
        Backend: "Backend",
        Ferramentas: "Ferramentas",
        "Inteligência Artificial": "Inteligência Artificial",
        "Soft Skills": "Habilidades Interpessoais",
      },
      names: {
        "Agentes de IA": "Agentes de IA",
        "Trabalho em Equipe": "Trabalho em Equipe",
        "Resolução de Problemas": "Resolução de Problemas",
        Comunicação: "Comunicação",
      },
    },
    contact: {
      title: "Entre em Contato",
      heading: "Vamos Conversar!",
      description:
        "Acesse meu Linktree para encontrar minhas redes e outras formas de entrar em contato.",
      link: "Meu Linktree",
    },
    scrollToTop: "Voltar ao topo",
  },
  en: {
    pageTitle: "Kayky – Junior Systems Analyst | Back-end C#",
    metaDescription:
      "Portfolio of Kayky, a Junior Systems Analyst at CI&T focused on back-end development with C# and studying Artificial Intelligence.",
    header: {
      nav: ["About", "Experience", "Projects", "Education", "Skills", "Contact"],
      language: "Language",
      darkMode: "Enable dark mode",
      lightMode: "Enable light mode",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      home: "Kayky Matos - home",
    },
    hero: {
      specialization: "Back-end · C# · .NET · AI Agents",
      greeting: "Hello, I'm",
      description:
        "Systems Analyst at CI&T, focused on back-end development with C# and .NET, with knowledge of Artificial Intelligence and building agents with Microsoft Foundry.",
      projects: "View projects",
      contact: "Get in touch",
    },
    experience: {
      title: "Professional Experience",
      entries: [
        {
          period: "July 2025 - Present",
          role: "Junior Systems Analyst",
          description:
            "Developing and maintaining back-end solutions with C# and .NET, focusing on microservices and distributed architectures. Implementing solutions and features aligned with business requirements.",
          achievements: [
            "Developing back-end applications, microservices, and APIs with C# and .NET",
            "Implementing asynchronous communication with RabbitMQ and distributed caching with Redis",
            "Containerizing applications with Docker",
            "Applying Clean Architecture and SOLID principles",
            "Developing unit tests with xUnit",
            "Managing source control with Git",
          ],
        },
        {
          period: "2022 - July 2025",
          role: "Junior Full Stack Developer",
          description:
            "Developed and maintained robust applications, delivering efficient and scalable solutions to meet customer needs.",
          achievements: [
            "Implemented new system features",
            "Optimized processes and continuously improved applications",
          ],
        },
        {
          period: "2021 - 2022",
          role: "Technical Support Analyst",
          description:
            "Provided technical support to customers by diagnosing and resolving internet connectivity and network infrastructure issues, ensuring customer satisfaction and service continuity.",
          achievements: [
            "Reduced average issue resolution time",
            "Improved customer satisfaction through fast and effective support",
          ],
        },
      ],
    },
    projects: {
      title: "Projects",
      entries: [
        {
          description:
            "A project created during the Systems Analysis and Development program, using ASP.NET with MVC architecture and Bootstrap.",
          demoTitle: "live demo",
          imageAlt: "project image",
        },
        {
          description:
            "SimuleInvest is an Angular investment simulator that lets users calculate and visualize investment growth by entering an initial amount, monthly contribution, interest rate, and duration. This intuitive tool is hosted on Render.",
          demoTitle: "live demo",
          imageAlt: "project image",
        },
        {
          description:
            "A PDF commercial document generator built with clean architecture in .NET. The API validates input data, processes discount and fee calculations, and renders dynamic layouts in memory using QuestPDF, delivering the final file with no hassle.",
          demoTitle: "live demo",
          imageAlt: "project image",
        },
      ],
      fallbackEntry: {
        description: "Project description coming soon.",
        demoTitle: "live demo",
        imageAlt: "project image",
      },
      carousel: "carousel",
      slide: "slide",
      repeat: "repeated",
      previous: "Previous project",
      next: "Next project",
      visit: "View project",
      code: "Source code",
    },
    education: {
      title: "Education",
      entries: [
        {
          title: "Technical Program in Systems Analysis and Development",
          description:
            "Comprehensive education in Systems Analysis and Development.",
        },
        {
          title: "Associate Degree in Systems Analysis and Development",
          description:
            "Comprehensive education in Systems Analysis and Development.",
        },
      ],
    },
    skills: {
      title: "Skills",
      categories: {
        Frontend: "Frontend",
        Backend: "Backend",
        Ferramentas: "Tools",
        "Inteligência Artificial": "Artificial Intelligence",
        "Soft Skills": "Soft Skills",
      },
      names: {
        "Agentes de IA": "AI Agents",
        "Trabalho em Equipe": "Teamwork",
        "Resolução de Problemas": "Problem Solving",
        Comunicação: "Communication",
      },
    },
    contact: {
      title: "Get in Touch",
      heading: "Let's Talk!",
      description:
        "Visit my Linktree to find my social profiles and other ways to get in touch.",
      link: "My Linktree",
    },
    scrollToTop: "Back to top",
  },
  es: {
    pageTitle: "Kayky – Analista de Sistemas Júnior | Back-end C#",
    metaDescription:
      "Portafolio de Kayky, Analista de Sistemas Júnior en CI&T, enfocado en desarrollo back-end con C# y en Inteligencia Artificial.",
    header: {
      nav: ["Sobre mí", "Experiencia", "Proyectos", "Formación", "Habilidades", "Contacto"],
      language: "Idioma",
      darkMode: "Activar modo oscuro",
      lightMode: "Activar modo claro",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      home: "Kayky Matos - inicio",
    },
    hero: {
      specialization: "Back-end · C# · .NET · Agentes de IA",
      greeting: "Hola, soy",
      description:
        "Analista de Sistemas en CI&T, enfocado en el desarrollo back-end con C# y .NET, con conocimientos de Inteligencia Artificial y creación de agentes con Microsoft Foundry.",
      projects: "Ver proyectos",
      contact: "Contactar",
    },
    experience: {
      title: "Experiencia Profesional",
      entries: [
        {
          period: "Julio de 2025 - Actualidad",
          role: "Analista de Sistemas Júnior",
          description:
            "Desarrollo y mantenimiento de soluciones back-end con C# y .NET, con foco en microservicios y arquitecturas distribuidas. Implementación de soluciones y funcionalidades alineadas con los requisitos del negocio.",
          achievements: [
            "Desarrollo de aplicaciones back-end, microservicios y APIs con C# y .NET",
            "Implementación de comunicación asíncrona con RabbitMQ y caché distribuida con Redis",
            "Contenerización de aplicaciones con Docker",
            "Aplicación de los principios de Clean Architecture y SOLID",
            "Desarrollo de pruebas unitarias con xUnit",
            "Control de versiones con Git",
          ],
        },
        {
          period: "2022 - Julio de 2025",
          role: "Desarrollador Full Stack Júnior",
          description:
            "Desarrollo y mantenimiento de aplicaciones robustas, ofreciendo soluciones eficientes y escalables para satisfacer las necesidades de los clientes.",
          achievements: [
            "Implementación de nuevas funcionalidades en el sistema",
            "Optimización de procesos y mejora continua de las aplicaciones",
          ],
        },
        {
          period: "2021 - 2022",
          role: "Analista de Soporte Técnico",
          description:
            "Soporte técnico a clientes mediante el diagnóstico y la resolución de problemas de conectividad a Internet e infraestructura de red, garantizando la satisfacción del cliente y la continuidad del servicio.",
          achievements: [
            "Reducción del tiempo medio de resolución de problemas",
            "Mejora de la satisfacción del cliente mediante un soporte ágil y eficaz",
          ],
        },
      ],
    },
    projects: {
      title: "Proyectos",
      entries: [
        {
          description:
            "Proyecto creado durante el curso de Análisis y Desarrollo de Sistemas, utilizando ASP.NET con arquitectura MVC y Bootstrap.",
          demoTitle: "demostración en vivo",
          imageAlt: "imagen del proyecto",
        },
        {
          description:
            "SimuleInvest es un simulador de inversiones en Angular que permite calcular y visualizar fácilmente la evolución de las inversiones mediante parámetros como el importe inicial, la aportación mensual, la tasa de interés y la duración. Esta herramienta intuitiva está alojada en Render.",
          demoTitle: "demostración en vivo",
          imageAlt: "imagen del proyecto",
        },
        {
          description:
            "Generador de documentos comerciales en PDF desarrollado con arquitectura limpia en .NET. La API valida los datos de entrada, procesa cálculos de descuentos y tarifas, y renderiza diseños dinámicos en memoria con QuestPDF, entregando el archivo final sin complicaciones.",
          demoTitle: "demostración en vivo",
          imageAlt: "imagen del proyecto",
        },
      ],
      fallbackEntry: {
        description: "Descripción de este proyecto próximamente.",
        demoTitle: "demostración en vivo",
        imageAlt: "imagen del proyecto",
      },
      carousel: "carrusel",
      slide: "diapositiva",
      repeat: "repetido",
      previous: "Proyecto anterior",
      next: "Proyecto siguiente",
      visit: "Ver proyecto",
      code: "Código",
    },
    education: {
      title: "Formación Académica",
      entries: [
        {
          title: "Curso técnico de Análisis y Desarrollo de Sistemas",
          description:
            "Formación integral en Análisis y Desarrollo de Sistemas.",
        },
        {
          title: "Grado en Análisis y Desarrollo de Sistemas",
          description:
            "Formación integral en Análisis y Desarrollo de Sistemas.",
        },
      ],
    },
    skills: {
      title: "Habilidades",
      categories: {
        Frontend: "Frontend",
        Backend: "Backend",
        Ferramentas: "Herramientas",
        "Inteligência Artificial": "Inteligencia Artificial",
        "Soft Skills": "Habilidades Interpersonales",
      },
      names: {
        "Agentes de IA": "Agentes de IA",
        "Trabalho em Equipe": "Trabajo en Equipo",
        "Resolução de Problemas": "Resolución de Problemas",
        Comunicação: "Comunicación",
      },
    },
    contact: {
      title: "Contacto",
      heading: "¡Hablemos!",
      description:
        "Visita mi Linktree para encontrar mis redes sociales y otras formas de contactarme.",
      link: "Mi Linktree",
    },
    scrollToTop: "Volver arriba",
  },
} as const;
