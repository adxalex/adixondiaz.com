/* ===== Traducciones — paridad total ES/EN ===== */

const translations = {
  es: {
    meta: {
      title: "Adixon Diaz | Observabilidad & SRE — Elastic Stack, Dynatrace y AI Engineering",
      description: "Ingeniero de Observabilidad y SRE especializado en Elastic Stack y Dynatrace, evolucionando hacia AI Engineering. Portfolio, experiencia y proyectos de monitorización, SLO/SLI y automatización."
    },
    nav: {
      about: "Sobre mí",
      stack: "Stack técnico",
      projects: "Proyectos",
      experience: "Experiencia",
      education: "Formación",
      contact: "Contacto"
    },
    hero: {
      kicker: "Observabilidad & SRE",
      tagline: "Observabilidad & SRE | Elastic Stack & Dynatrace | evolucionando hacia AI Engineering",
      lead: "Diseño, implemento y opero plataformas de observabilidad end-to-end en entornos críticos y regulados.",
      ctaProjects: "Ver proyectos",
      ctaContact: "Contacto"
    },
    banner: {
      caption: "Observando sistemas, señales y datos — todos los días."
    },
    about: {
      heading: "Sobre mí",
      paragraph: "Ingeniero de Observabilidad y SRE con experiencia sólida en Elasticsearch (Elastic Stack completo) y Dynatrace, las dos plataformas de referencia en monitorización empresarial. Actualmente lidero la migración de múltiples integraciones de clientes desde Elasticsearch hacia Dynatrace, con desarrollo en Python para autenticación vía API y extracción de datos, además de mantenimiento de instrumentación de trazabilidad con OpenTelemetry ya implementada (envío de datos en formato OTLP, identificación de trazas padre-hijo por trace ID). He diseñado, implementado y operado plataformas de observabilidad end-to-end en entornos críticos y regulados, cubriendo métricas, logs y trazas, definición de SLO/SLI, automatización de despliegues y resolución proactiva de incidencias. Combino profundidad técnica con comunicación clara hacia cliente: gestión estructurada de tickets, seguimiento de acuerdos de servicio y mantenimiento de la comunicación durante toda la incidencia. En paralelo, estoy cursando un bootcamp de AI Engineering (The Bridge, desde mayo 2026) para incorporar automatización basada en IA a la práctica de observabilidad."
    },
    stack: {
      heading: "Stack técnico",
      groups: [
        {
          title: "Observabilidad & Monitorización",
          items: ["Elasticsearch", "Logstash", "Filebeat/Beats", "Kibana (Elastic Stack)", "Dynatrace", "Application Manager", "PRTG", "APM", "Grafana", "Prometheus", "OpenTelemetry"]
        },
        {
          title: "SRE & Prácticas",
          items: ["Definición de SLO/SLI", "Gestión de incidencias", "Dashboards y alerting", "Gestión de tickets (Jira)", "Documentación de procedimientos técnicos"]
        },
        {
          title: "Automatización & Scripting",
          items: ["Python", "Shell Script", "PowerShell Script", "Puppet", "GitHub", "REST APIs"]
        },
        {
          title: "Cloud & Datos",
          items: ["AWS (EC2, RDS, VPC, Lambda, Glue, DMS, CloudFormation, CloudWatch)", "CloudEndure", "Apache NiFi", "Azure Event Hub (equivalente gestionado de Kafka)", "SQL Azure"]
        },
        {
          title: "Sistemas & Redes",
          items: ["Linux", "Windows Server", "SQL", "Nginx", "Routing", "Switching", "Firewall"]
        },
        {
          title: "Contenedores",
          note: "Nivel personal/lab — conocimiento práctico desde infraestructura personal, no en entornos productivos de cliente.",
          items: ["Docker", "Kubernetes"]
        }
      ]
    },
    projects: {
      heading: "Proyectos destacados",
      items: [
        {
          title: "Migración de integraciones Elasticsearch → Dynatrace",
          meta: "Inno-IT · En curso",
          description: "Responsable de organizar y priorizar la cartera completa de clientes integrados con Elasticsearch, analizando la casuística de cada origen de datos y definiendo la estrategia óptima de extracción e integración. Desarrollo en Python de flujos de autenticación y extracción vía API (token, env ID, app ID), manejo de errores y parsing de respuestas para reemplazar el envío de logs a Elastic por el envío a Dynatrace."
        },
        {
          title: "Mantenimiento de instrumentación OpenTelemetry",
          meta: "Inno-IT",
          description: "Gestión del envío de datos en formato OTLP hacia el backend de observabilidad, asegurando la correcta identificación de trazas padre-hijo mediante trace ID."
        },
        {
          title: "Trazabilidad con OpenTelemetry y logging estructurado",
          meta: "Banco Ripley",
          description: "Desarrollo en Python de instrumentación de tracing y de bibliotecas de logging para generar salidas en JSON enviadas a Elasticsearch y Dynatrace."
        },
        {
          title: "NOC con Grafana + Elasticsearch + Prometheus",
          meta: "GPS Chile",
          description: "Implementación de un NOC en la nube, integrando Elasticsearch y Prometheus para la ingesta de datos; construcción de dashboards y métricas para monitorización de infraestructura y aplicaciones en tiempo real."
        },
        {
          title: "Implementación ELK on-premise",
          meta: "GPS Chile",
          description: "Liderazgo end-to-end del diseño e implementación de un stack ELK on-premise — arquitectura, dimensionamiento, planificación de recursos y coaching técnico a ingenieros junior en un entorno regulado."
        },
        {
          title: "DRP híbrido on-premise/AWS",
          meta: "GPS Chile",
          description: "Diseño y entrega de soluciones de disaster recovery híbridas con CloudEndure e Infraestructura como Código (CloudFormation)."
        },
        {
          title: "Migración de más de 100 servidores",
          meta: "GPS Chile",
          description: "Migración de servidores Windows/Linux entre clusters VMware con Zerto."
        }
      ]
    },
    experience: {
      heading: "Experiencia profesional",
      items: [
        { role: "Observability Consultant", company: "Inno-IT (remoto, internacional)", period: "Jun 2025 – Presente" },
        { role: "Data Engineer and Monitoring Specialist", company: "Ripley Bank (Chile, remoto)", period: "Abr 2021 – 2025" },
        { role: "Senior Operational Continuity Engineer (Acting Lead)", company: "GPS Chile", period: "Feb 2016 – Dic 2020" },
        { role: "Server Administrator (Freelance)", company: "Vainatec, Chile", period: "Dic 2020 – May 2021" },
        { role: "Server Administrator", company: "Hoet, Peláez, Castillo & Duque, Venezuela", period: "Sept 2014 – Nov 2015" }
      ]
    },
    education: {
      heading: "Formación y certificaciones",
      bootcamp: {
        title: "AI Engineering Bootcamp",
        meta: "The Bridge · Mayo 2026 – presente",
        tags: ["Python aplicado a IA generativa", "APIs y datos", "Prompt & Context Engineering", "Arquitecturas y modelos de IA", "RAG Engineering", "AI Agents Engineering", "MLOps para IA Generativa"]
      },
      certs: [
        { name: "AWS Certified Solutions Architect – Associate", org: "Amazon Web Services, 2018" },
        { name: "Manage your Scrum Project with Jira Agile; Selenium con Java", org: "Udemy, 2020" },
        { name: "Azure Fundamentals", org: "Lourtec, 2021" },
        { name: "Python", org: "Udemy, 2022" },
        { name: "Microsoft Certified Solutions Expert (MCSE)", org: "Lourtec, 2014–2015" },
        { name: "Ingeniería en Computación", org: "Universidad Alejandro de Humboldt, Venezuela, 2009–2013" }
      ],
      languagesHeading: "Idiomas",
      languages: [
        { name: "Español", level: "Nativo" },
        { name: "Inglés", level: "B2+" }
      ]
    },
    contact: {
      heading: "Contacto",
      lead: "¿Hablamos de tu próximo proyecto de observabilidad?"
    },
    footer: {
      rights: "Todos los derechos reservados."
    }
  },

  en: {
    meta: {
      title: "Adixon Diaz | Observability & SRE Engineer — Elastic Stack, Dynatrace & AI Engineering",
      description: "Observability and SRE Engineer specialized in Elastic Stack and Dynatrace, evolving into AI Engineering. Portfolio, experience, and projects in monitoring, SLO/SLI, and automation."
    },
    nav: {
      about: "About",
      stack: "Tech Stack",
      projects: "Projects",
      experience: "Experience",
      education: "Education",
      contact: "Contact"
    },
    hero: {
      kicker: "Observability & SRE",
      tagline: "Observability & SRE | Elastic Stack & Dynatrace | evolving into AI Engineering",
      lead: "I design, implement, and operate end-to-end observability platforms in critical, regulated environments.",
      ctaProjects: "View projects",
      ctaContact: "Contact"
    },
    banner: {
      caption: "Watching systems, signals, and data — every single day."
    },
    about: {
      heading: "About me",
      paragraph: "Observability and SRE Engineer with solid experience in Elasticsearch (the full Elastic Stack) and Dynatrace, the two reference platforms in enterprise monitoring. I currently lead the migration of multiple client integrations from Elasticsearch to Dynatrace, developing in Python for API authentication and data extraction, as well as maintaining already-implemented OpenTelemetry tracing instrumentation (sending data in OTLP format, identifying parent-child traces by trace ID). I have designed, implemented, and operated end-to-end observability platforms in critical, regulated environments, covering metrics, logs, and traces, SLO/SLI definition, deployment automation, and proactive incident resolution. I combine deep technical expertise with clear client communication: structured ticket management, tracking of service agreements, and maintaining communication throughout the entire incident. In parallel, I'm taking an AI Engineering bootcamp (The Bridge, starting May 2026) to bring AI-based automation into observability practice."
    },
    stack: {
      heading: "Tech Stack",
      groups: [
        {
          title: "Observability & Monitoring",
          items: ["Elasticsearch", "Logstash", "Filebeat/Beats", "Kibana (Elastic Stack)", "Dynatrace", "Application Manager", "PRTG", "APM", "Grafana", "Prometheus", "OpenTelemetry"]
        },
        {
          title: "SRE & Practices",
          items: ["SLO/SLI definition", "Incident management", "Dashboards and alerting", "Ticket management (Jira)", "Technical procedure documentation"]
        },
        {
          title: "Automation & Scripting",
          items: ["Python", "Shell Script", "PowerShell Script", "Puppet", "GitHub", "REST APIs"]
        },
        {
          title: "Cloud & Data",
          items: ["AWS (EC2, RDS, VPC, Lambda, Glue, DMS, CloudFormation, CloudWatch)", "CloudEndure", "Apache NiFi", "Azure Event Hub (managed equivalent of Kafka)", "SQL Azure"]
        },
        {
          title: "Systems & Networking",
          items: ["Linux", "Windows Server", "SQL", "Nginx", "Routing", "Switching", "Firewall"]
        },
        {
          title: "Containers",
          note: "Personal/lab level — hands-on knowledge from personal infrastructure, not from client production environments.",
          items: ["Docker", "Kubernetes"]
        }
      ]
    },
    projects: {
      heading: "Featured Projects",
      items: [
        {
          title: "Elasticsearch → Dynatrace integration migration",
          meta: "Inno-IT · Ongoing",
          description: "Responsible for organizing and prioritizing the full portfolio of clients integrated with Elasticsearch, analyzing each data source's specifics and defining the optimal extraction and integration strategy. Python development of authentication and extraction flows via API (token, env ID, app ID), error handling, and response parsing to replace log delivery to Elastic with delivery to Dynatrace."
        },
        {
          title: "OpenTelemetry instrumentation maintenance",
          meta: "Inno-IT",
          description: "Management of OTLP-format data delivery to the observability backend, ensuring correct identification of parent-child traces via trace ID."
        },
        {
          title: "OpenTelemetry tracing and structured logging",
          meta: "Banco Ripley",
          description: "Python development of tracing instrumentation and logging libraries to produce JSON output sent to Elasticsearch and Dynatrace."
        },
        {
          title: "NOC with Grafana + Elasticsearch + Prometheus",
          meta: "GPS Chile",
          description: "Implementation of a cloud-based NOC, integrating Elasticsearch and Prometheus for data ingestion; built dashboards and metrics for real-time infrastructure and application monitoring."
        },
        {
          title: "On-premise ELK stack implementation",
          meta: "GPS Chile",
          description: "End-to-end leadership of the design and implementation of an on-premise ELK stack — architecture, sizing, resource planning, and technical coaching for junior engineers in a regulated environment."
        },
        {
          title: "Hybrid on-premise/AWS DRP",
          meta: "GPS Chile",
          description: "Design and delivery of hybrid disaster recovery solutions using CloudEndure and Infrastructure as Code (CloudFormation)."
        },
        {
          title: "Migration of 100+ servers",
          meta: "GPS Chile",
          description: "Migration of Windows/Linux servers between VMware clusters using Zerto."
        }
      ]
    },
    experience: {
      heading: "Professional Experience",
      items: [
        { role: "Observability Consultant", company: "Inno-IT (remote, international)", period: "Jun 2025 – Present" },
        { role: "Data Engineer and Monitoring Specialist", company: "Ripley Bank (Chile, remote)", period: "Apr 2021 – 2025" },
        { role: "Senior Operational Continuity Engineer (Acting Lead)", company: "GPS Chile", period: "Feb 2016 – Dec 2020" },
        { role: "Server Administrator (Freelance)", company: "Vainatec, Chile", period: "Dec 2020 – May 2021" },
        { role: "Server Administrator", company: "Hoet, Peláez, Castillo & Duque, Venezuela", period: "Sep 2014 – Nov 2015" }
      ]
    },
    education: {
      heading: "Education & Certifications",
      bootcamp: {
        title: "AI Engineering Bootcamp",
        meta: "The Bridge · May 2026 – present",
        tags: ["Python applied to generative AI", "APIs and data", "Prompt & Context Engineering", "AI architectures and models", "RAG Engineering", "AI Agents Engineering", "MLOps for Generative AI"]
      },
      certs: [
        { name: "AWS Certified Solutions Architect – Associate", org: "Amazon Web Services, 2018" },
        { name: "Manage your Scrum Project with Jira Agile; Selenium with Java", org: "Udemy, 2020" },
        { name: "Azure Fundamentals", org: "Lourtec, 2021" },
        { name: "Python", org: "Udemy, 2022" },
        { name: "Microsoft Certified Solutions Expert (MCSE)", org: "Lourtec, 2014–2015" },
        { name: "Computer Engineering", org: "Universidad Alejandro de Humboldt, Venezuela, 2009–2013" }
      ],
      languagesHeading: "Languages",
      languages: [
        { name: "Spanish", level: "Native" },
        { name: "English", level: "B2+" }
      ]
    },
    contact: {
      heading: "Contact",
      lead: "Let's talk about your next observability project."
    },
    footer: {
      rights: "All rights reserved."
    }
  }
};
