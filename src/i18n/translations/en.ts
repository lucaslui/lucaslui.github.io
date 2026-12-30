export default {
  nav: {
    about: "About",
    experience: "Experience",
    skills: "Skills",
    projects: "Projects",
    recommendations: "Recommendations",
    contact: "Contact",
  },
  hero: {
    badge: "Consultant at CI&T — open to new challenges",
    title: "Senior Software Engineer",
    titleHighlight: "& AI Engineer",
    description:
      "Senior Software Engineer and Technical Leader with a track record of delivering scalable digital products and modernizing legacy systems. Now expanding into AI Engineering — building LLM-powered systems, autonomous agents, and RAG architectures (LangChain/LangGraph) —, and a former researcher holding a PhD in Software Architecture, IoT, and Machine Learning. Passionate about turning business needs into robust solutions and pushing teams and products forward.",
    ctaPrimary: "Get in Touch",
    ctaSecondary: "View LinkedIn",
    location: "Campinas, SP",
    currentRole: "CI&T - Full Stack Software Engineer (Senior)",
  },
  about: {
    title: "About Me",
    card1: {
      title: "Tech Lead & Mentor",
      description:
        "Technical leadership on large-scale digital transformation and modernization initiatives, focused on architecture, code quality, and mentoring engineers. Driving adoption of best practices and collaboration across cross-functional teams.",
    },
    card2: {
      title: "Full-Stack Engineer",
      description:
        "Solid experience building scalable applications with Python, Node.js, Go, and React. Specialized in microservices, cloud-native architectures, and complex system integrations — the technical foundation behind AI solutions in production.",
    },
    card3: {
      title: "AI Engineer",
      description:
        "Building systems with Large Language Models, autonomous agents, and RAG architectures (LangChain, LangGraph) to solve real business problems. Former researcher holding a PhD in Machine Learning and Software Architecture, combining academic rigor with hands-on Generative AI product development.",
    },
  },
  experience: {
    title: "Professional Journey",
    present: "Present",
    timeline: [
      {
        role: "Full Stack Software Engineer (Senior)",
        company: "CI&T",
        period: "May 2025 - Present",
        description:
          "Software Developer at Grupo Boticário. Responsible for the development and maintenance of an internal application for Construction Project Management. The system covers the entire process—from registering the store related to the project, to managing construction progress, tasks, financial statements, planned and negotiated expenses, and supplier relationships.",
        achievements: [
          "Development and maintenance of Construction Project Management platform for Grupo Boticário",
          "Collaborated with PO, UX designer, and Squad Lead to align priorities and define MVP expectations",
          "Contributed to backlog estimation and day-to-day task organization",
          "Responsible for onboarding and knowledge sharing with new team members",
        ],
        technologies: [
          "Node.js",
          "React.js",
          "TypeScript",
          "PostgreSQL",
          "Docker",
        ],
      },
      {
        role: "Full Stack Software Engineer (Senior)",
        company: "CI&T",
        period: "Jan 2024 - May 2025",
        description:
          "Software Developer at Globo GAMA Ad Marketplace. Responsible for developing and maintaining systems for the programmatic media business. The system streamlines the automated buying and selling of media while optimizing Globo's inventory through auction-based ads, ensuring ad space is utilized effectively and profitably.\n\nKey responsibilities include ensuring the platform's robustness, scalability, and ability to handle large volumes of real-time data. Additionally, focus on maintaining system flexibility to adapt to market demands while preserving service integrity and performance.",
        achievements: [
          "Globo (GAMA): Development in Javascript, Python, Golang, Kotlin and React for media platform",
          "GCP infrastructure implementation with Terraform",
          "AdTech tools development",
        ],
        technologies: [
          "Javascript",
          "Python",
          "Golang",
          "Kotlin",
          "Java",
          "React",
          "Next.js",
          "GCP",
        ],
      },
      {
        role: "Back-end Software Engineer (Senior)",
        company: "Tractian",
        period: "May 2023 - Jan 2024",
        description:
          'Software Engineer at Maintenance Management Software (TracOS). Contributed to the development of an intuitive application designed for efficient maintenance management. Responsible for the architecture and development of the "Planning and Automation" product, which automates and optimizes preventative maintenance routines.',
        achievements: [
          "Architecture and development of the Planning and Automation product",
          "Automated and optimized preventative maintenance routines",
          "Added new features, resolved issues, and enhanced service design and architecture",
        ],
        technologies: ["Node.js", "Python", "MongoDB", "Docker", "REST APIs"],
      },
      {
        role: "Full Stack Software Engineer (Mid-Level)",
        company: "Padtec",
        period: "Dec 2021 - May 2023",
        description:
          "Software Engineer at Smartsite Project. Contributed to the development of a platform for managing infrastructure equipment at telecommunications sites. Responsible for defining technical requirements during the solution discovery phase. Designed and implemented the system architecture, including data collection in edge environments, cloud-based processing and storage, and data visualization through a web application.",
        achievements: [
          "Defined technical requirements during solution discovery and business planning phase",
          "Designed and implemented full system architecture from edge data collection to cloud processing",
          "Developed web application for data visualization and system management",
        ],
        technologies: [
          "Node.js",
          "React.js",
          "Python",
          "IoT",
          "Cloud",
          "Docker",
          "REST APIs",
        ],
      },
    ],
  },
  skills: {
    title: "Tech Stack",
    backend: "Backend",
    frontend: "Frontend",
    database: "Database & Infra",
    integrations: "Integrations & AI",
    methodologies: "Methodologies & Architecture",
  },
  projects: {
    title: "Featured Projects",
    subtitle: "Some of the projects I've developed",
    viewCode: "View Code",
    viewDemo: "View Demo",
    viewMore: "View More Projects",
    items: [
      {
        title: "Asset Management System",
        description:
          "Provide asset management for clients in a multi-tenant scheme. Company management, support users (back office), company users, company units, unit assets.",
        tech: ["Node.js", "Typescript", "Express", "MongoDB", "Swagger"],
        github: "https://github.com/lucaslui/backend-ams",
        demo: null,
        icon: "location",
      },
    ],
  },
  recommendations: {
    title: "Recommendations",
    subtitle: "What colleagues and leaders say about my work",
    linkedinButton: "View more on LinkedIn",
    items: [
      {
        name: "Pedro Bigon",
        role: "Product Marketing Manager | Go-To-Market Strategy | Positioning & Messaging | Market Intelligence",
        date: "May 2025",
        text: "I had the pleasure of working with Lucas for about 18 months at Padtec, where we were part of the Innovation team developing digital products from scratch. Lucas was one of the most reliable and collaborative engineers I’ve worked with. We worked together on the Smart Site project, an IoT platform for telecom infrastructure management, where Lucas played a key role throughout the entire journey, from discovery to delivery. In the early stages, his technical insight was instrumental in helping us define a feasible and scalable architecture. He actively contributed to shaping the solution from a systems and integration perspective, ensuring our technical decisions aligned with the product vision. Lucas was a full-stack engineer in the truest sense: he worked across the backend, middleware, and frontend with confidence and consistency. His ability to navigate between different layers of the stack while maintaining high standards of code quality and system performance made a huge difference to the project’s success. Beyond his technical skills, Lucas brought a strong sense of ownership and commitment to the team. He was proactive in identifying improvements, highly structured in his deliveries, and always available to support his peers. Lucas is a rare professional who combines deep technical expertise with product awareness and strong collaboration. Any team would be lucky to have him on board!",
      },
    ],
  },
  contact: {
    title: "Let's Work Together?",
    description:
      "I'm available for freelance projects, technical consulting and mentoring in software development.",
    card1: {
      title: "Freelance & Consulting",
      description:
        "Modern web application development, system architecture, and legacy modernization.",
    },
    card2: {
      title: "Technical Mentoring",
      description:
        "Career guidance, code review, best practices and adoption of new technologies.",
    },
    emailButton: "Send Email",
    linkedinButton: "LinkedIn",
    locationText: "Campinas, SP - Brazil",
    form: {
      title: "Send a Message",
      name: "Name",
      namePlaceholder: "Your full name",
      email: "Email",
      emailPlaceholder: "your@email.com",
      service: "Service Type",
      serviceFreelance: "Freelance Project",
      serviceMentoring: "Mentoring",
      serviceConsulting: "Consulting",
      serviceOther: "Other",
      message: "Message",
      messagePlaceholder: "Tell me about your project or need...",
      submit: "Send Message",
      sending: "Sending...",
      successMessage: "Message sent successfully! I'll get back to you soon.",
      errorMessage:
        "Error sending message. Please try again or contact me via email.",
    },
  },
  footer: {
    rights: "All rights reserved.",
  },
};
