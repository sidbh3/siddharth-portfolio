export const profile = {
  name: "Siddharth Bhatia",
  role: "Full Stack Developer",
  stack: "MERN Stack  •  React  •  Node.js  •  AI / LLM",
  location: "Noida, Uttar Pradesh, India",
  email: "siddharth.bhatia.in@gmail.com",
  phone: "+91 76185 16931",
  linkedin: "https://www.linkedin.com/in/siddharth-bhatia-a222b9199/",
  github: "https://github.com/sidbh3",
  leetcode: "https://leetcode.com/u/siddharthbhatia27",
  availability: "Available immediately — open to relocation",
  summary:
    "MERN Stack Developer with 2.5+ years building scalable, production-grade web applications with React, Node.js, Express and MongoDB — plus TypeScript, Redis and RabbitMQ. Strong in REST API design, microservices, JWT auth, RBAC, real-time systems and performance optimisation. Delivered 3 enterprise applications for startup and Indian Air Force (IAF) clients, improving API response times by 35% and reducing MongoDB query time by 40%.",
};

export const stats = [
  { value: "2.5+", label: "Years Experience" },
  { value: "3", label: "Enterprise Apps Delivered" },
  { value: "35%", label: "Faster API Responses" },
  { value: "40%", label: "Faster MongoDB Queries" },
];

export const skills = [
  {
    group: "MERN Stack",
    items: ["MongoDB", "Express.js", "React.js", "Node.js", "Next.js"],
  },
  {
    group: "Frontend",
    items: ["React.js", "Next.js", "TypeScript", "Redux Toolkit", "React Query", "Tailwind CSS", "Shadcn UI", "MapLibre GL", "Vite"],
  },
  {
    group: "Backend & Architecture",
    items: ["Node.js", "Express.js", "REST APIs", "GraphQL", "Microservices", "Event-Driven Architecture", "System Design"],
  },
  {
    group: "AI / ML",
    items: ["OpenAI API", "LLMs", "Generative AI", "Prompt Engineering", "RAG", "NLP", "Document Intelligence", "Qwen 7B"],
  },
  {
    group: "Databases & Messaging",
    items: ["MongoDB", "PostgreSQL", "Redis", "RabbitMQ", "WebSockets", "Redis Pub/Sub"],
  },
  {
    group: "Security, DevOps & Tools",
    items: ["JWT Authentication", "RBAC", "OTP Email Verification", "Docker", "AWS (S3, EC2)", "GitHub Actions", "CI/CD", "Jest", "Postman", "Linux"],
  },
];

export const experience = [
  {
    role: "Full Stack Developer (MERN Stack)",
    company: "Ekvayu Tech Pvt. Ltd.",
    period: "Jul 2024 — Dec 2026",
    location: "Noida, India",
    points: [
      "Delivered 3 production-grade enterprise applications for startup and defence (IAF) clients using React, Node.js, Express, MongoDB and Redis.",
      "Designed event-driven microservices with RabbitMQ for async inter-service communication — improving API response times by 35% and enhancing scalability.",
      "Optimised MongoDB schema design, indexing and aggregation pipelines — reducing query execution time by 40%.",
      "Built secure REST APIs with JWT authentication, RBAC for multi-role access control and OTP-based email verification.",
      "Established Jest-based unit & integration testing practices to improve code quality and reliability.",
      "Automated document analysis, content extraction and summarisation by integrating OpenAI APIs and LLM modules.",
    ],
  },
];

export const projects = [
  {
    title: "InsureHub — Insurance Marketplace & Management Platform",
    stack: ["React", "Vite", "Redux Toolkit", "Node.js", "Express.js", "MongoDB Atlas", "JWT", "Razorpay"],
    description:
      "A Policybazaar-inspired insurance marketplace: compare 18 plans across 5 providers, get multi-step quotes, buy with a full purchase flow, and manage policies, renewals and claims from role-based dashboards.",
    highlights: [
      "Compare up to 3 plans side by side with filters, premium calculators, and multi-step quote forms for Health, Car, Bike, Life and Travel",
      "JWT access + refresh tokens with Customer / Admin / Agent roles — each dashboard sees only its own policies, claims and quotations",
      "Live MongoDB Atlas database with auto-seeding, a Help centre with 24 searchable FAQs, and InsureBot, a chatbot that answers from the live plan catalogue",
    ],
    metric: "18",
    metricLabel: "plans across 5 providers",
    live: "https://insurehub-gules.vercel.app",
    code: "https://github.com/sidbh3/insurehub",
  },
  {
    title: "ViralLens — Chat With Your Documents (RAG)",
    stack: ["Next.js", "Node.js", "PostgreSQL", "pgvector", "DeepSeek LLM", "Local Embeddings", "TypeScript"],
    description:
      "A production-minded RAG app: sign up, upload PDFs and documents, then chat with them and get answers grounded in the source text with page-level citations.",
    highlights: [
      "Multi-document retrieval with per-document caps — comparative questions answer across documents, and the app abstains when the answer is not in the documents",
      "Embeddings run locally in the backend (Xenova/all-MiniLM-L6-v2, 384 dims) — no embedding API key needed; chat via DeepSeek",
      "Versioned uploads, cross-user isolation, and deletion verified end-to-end; deployed on Vercel + Render with PostgreSQL",
    ],
    metric: "22/22",
    metricLabel: "automated tests passing",
    live: "https://virallens-mu.vercel.app",
    code: "https://github.com/sidbh3/virallens",
  },
  {
    title: "Uber Clone — Ride-Booking App",
    stack: ["React", "Express.js", "Node.js", "Socket.io", "RBAC", "OTP"],
    description:
      "A full ride-booking flow built from scratch: register as a rider, driver or admin, book a ride, pay before the trip starts, and message the driver live.",
    highlights: [
      "Login-first flow with role-based access — rider books & pays, driver accepts & earns, admin sees all users, trips & revenue",
      "Book → pay with UPI, card or cash (fare + 5% GST, transaction ID) — the trip starts only after payment",
      "Live driver chat over WebSocket, an AI help agent, and OTP email verification on login & register",
    ],
    metric: "3",
    metricLabel: "roles — rider, driver, admin",
    live: "https://uber-mu-eight.vercel.app",
    code: "https://github.com/sidbh3/uber",
  },
  {
    title: "Vora — Framework Compliance Management Platform",
    stack: ["Node.js", "Express.js", "MongoDB", "RabbitMQ", "Redis", "WebSockets"],
    description:
      "A distributed microservices compliance platform supporting 10+ asynchronous workflows, with real-time collaboration via WebSockets and Redis Pub/Sub.",
    highlights: [
      "AI-powered control extraction & compliance mapping — 60% less manual review",
      "JWT auth, RBAC & OTP verification across 3 user role tiers",
      "10+ async workflows in a distributed microservices architecture",
    ],
    metric: "60%",
    metricLabel: "less manual review",
  },
  {
    title: "Intelligent Decision Support System (IDSS) — Indian Air Force",
    stack: ["React 18", "TypeScript", "Redux Toolkit", "Shadcn UI", "MapLibre GL"],
    description:
      "A secure document-intelligence platform with AI-powered document processing for classified information, with geospatial visualisation at scale.",
    highlights: [
      "AI-powered upload & extraction for text, audio, video and files — 50% less manual effort",
      "Geospatial visualisation with MapLibre GL & Leaflet across 100K+ data points",
      "RBAC route guards & secure session management for classified data",
    ],
    metric: "50%",
    metricLabel: "less manual effort",
  },
  {
    title: "Phishing Mail Detection Dashboard — Indian Air Force",
    stack: ["React.js", "TypeScript", "Vite", "Tailwind CSS", "React Query"],
    description:
      "A real-time phishing detection dashboard processing 1000+ threat indicators, with DKIM & DMARC verification for cybersecurity analysts.",
    highlights: [
      "Real-time processing of 1000+ threat indicators — detection accuracy up 30%",
      "React Query caching — 45% fewer redundant API requests",
      "Granular RBAC workflows for multiple cybersecurity analyst roles",
    ],
    metric: "30%",
    metricLabel: "better detection accuracy",
  },
];

export const education = {
  degree: "B.Tech in Computer Science & Engineering",
  school: "College of Engineering Roorkee (COER)",
  period: "2020 — 2024",
  cgpa: "CGPA 7.04 / 10",
};
