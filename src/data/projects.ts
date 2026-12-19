export type Project = {
  name: string;
  art: string;
  domains: string[];
  summary: string;
  approach: string;
  detail: string;
  tech: string[];
  github: string;
};

export const projects: Project[] = [
  {
    name: "DarkPattern Court",
    art: "/projects/darkpattern.svg",
    domains: ["Agentic AI", "Machine learning"],
    summary: "A browser investigator that documents deceptive design choices.",
    approach:
      "At each decision point, a Playwright agent explores three possible paths. It compares page structure, text positions and visual evidence, then retrieves consumer protection guidelines with BM25 to produce PDF evidence cards.",
    detail:
      "The offline Chrome extension takes a different route. A quantized DistilBERT model runs in the browser and highlights suspicious wording without sending page text to the cloud.",
    tech: [
      "Python",
      "FastAPI",
      "Playwright",
      "Beam search",
      "OCR",
      "BM25",
      "DistilBERT",
      "ONNX Runtime Web",
    ],
    github:
      "https://github.com/S-PANDIYAN/darkpattern-court--An-Agentic-UX-Forensics-System-",
  },
  {
    name: "Sentinel",
    art: "/projects/sentinel.svg",
    domains: ["Computer vision", "Machine learning", "Backend"],
    summary:
      "Live crowd maps that show where movement slows and bottlenecks form.",
    approach:
      "YOLOv8 detects people in each frame. DeepSORT tracks them across frames, while optical flow measures movement. Density heatmaps and motion vectors show where crowds gather and how they move.",
    detail:
      "Switching to YOLOv8m at 1280px raised average detections from 15.9 to 24.8 per frame. The FastAPI service streams processing updates over a WebSocket.",
    tech: [
      "Python",
      "YOLOv8m",
      "DeepSORT",
      "OpenCV",
      "TensorRT",
      "FastAPI",
      "WebSockets",
      "Docker",
    ],
    github: "https://github.com/S-PANDIYAN/Sentinel",
  },
  {
    name: "SciQ-AI",
    art: "/projects/sciq.svg",
    domains: ["Generative AI", "Full stack", "Backend"],
    summary:
      "Ask questions about a research paper and trace answers to the source.",
    approach:
      "The retrieval pipeline splits papers into 512-token passages with 64 tokens of overlap. It converts each passage into a 1,536-dimensional vector and stores it in PostgreSQL with pgvector.",
    detail:
      "FastAPI searches for passages relevant to the question in under 250 ms. The assistant uses those passages to answer with citations, even for papers over 50 pages long.",
    tech: [
      "Python",
      "FastAPI",
      "React",
      "PostgreSQL",
      "pgvector",
      "RAG",
      "Docker Compose",
    ],
    github: "https://github.com/S-PANDIYAN/sciq-assist",
  },
  {
    name: "Student Leave Application Portal",
    art: "/projects/leave-portal.svg",
    domains: ["Full stack", "Web apps", "Backend"],
    summary:
      "A leave request portal that generates a PDF letter after final approval.",
    approach:
      "Students, faculty and administrators each have a dedicated dashboard. The portal checks permissions and validates four possible status transitions across three approval tiers.",
    detail:
      "After final approval, ReportLab generates the acceptance letter in one click. The portal protects accounts and requests with salted password hashing, server-side sessions and CSRF tokens.",
    tech: [
      "Python",
      "Flask 3.0",
      "Jinja2",
      "SQLite",
      "ReportLab",
      "PBKDF2",
      "Docker",
    ],
    github: "https://github.com/S-PANDIYAN/SLAP",
  },
  {
    name: "AgentMesh",
    art: "/projects/agentmesh.svg",
    domains: ["Agentic AI", "Backend"],
    summary:
      "Five specialist agents review code and reconcile conflicting findings.",
    approach:
      "Agents cover security, code quality, performance, documentation and reasoning. They exchange structured JSON messages and share persistent memory. When findings disagree, the framework weighs confidence, priority and domain.",
    detail:
      "Acknowledgements, retries with exponential backoff and duplicate checks support reliable delivery. Optional Redis or RabbitMQ queues hold tasks for offline agents.",
    tech: ["Python", "Flask", "SQLite", "REST APIs", "Redis", "RabbitMQ"],
    github: "https://github.com/S-PANDIYAN/AgentMesh",
  },
  {
    name: "Khata Shield",
    art: "/projects/khata-shield.svg",
    domains: ["Web apps"],
    summary: "An offline ledger for everyday business and personal finances.",
    approach:
      "The app stores records in the browser and caches static assets with a service worker. It calculates balances locally across business, personal and other entries without requiring a server.",
    detail:
      "A dashboard breaks down balances and charts six months of sales and cash inflows. Users can also schedule report exports.",
    tech: ["HTML5", "CSS3", "PWA", "Service workers", "LocalStorage"],
    github: "https://github.com/S-PANDIYAN/khata-shield",
  },
  {
    name: "LoadFlow",
    art: "/projects/loadflow.svg",
    domains: ["Backend"],
    summary:
      "A freight brokerage system that follows shipments through dispatch.",
    approach:
      "The service organizes shipment records around four dispatch stages. Role-based access control determines which operations each of three user roles can perform.",
    detail:
      "The Node.js backend separates dispatch operations across eight or more REST endpoints and stores shipment records in a normalized SQLite database.",
    tech: ["Node.js 22", "SQLite", "REST APIs", "Role-based access control"],
    github:
      "https://github.com/S-PANDIYAN/LoadFlow-Freight-Brokerage-Operations-Suite",
  },
  {
    name: "Auto-Email-Ticket-Categorizer",
    art: "/projects/ticket-classifier.svg",
    domains: ["Machine learning"],
    summary:
      "A support ticket classifier that hands uncertain cases to a person.",
    approach:
      "The prototype sorts synthetic support tickets into four categories. It represents single words and word pairs with TF-IDF and compares logistic regression against multinomial Naive Bayes.",
    detail:
      "Evaluation on synthetic tickets yielded a macro F1 score of 0.89. If the predicted probability falls below the confidence threshold, the ticket goes to human review.",
    tech: ["Python", "Scikit-learn", "TF-IDF", "Pandas", "Joblib"],
    github: "https://github.com/S-PANDIYAN/Auto-Email-Ticket-Categorizer",
  },
];

// Each triplet follows the project order in the corresponding resume.
const resumeProjects: Record<string, [string, string, string]> = {
  "Agentic AI Engineer": ["AgentMesh", "DarkPattern Court", "SciQ-AI"],
  "AI Engineer": ["DarkPattern Court", "AgentMesh", "SciQ-AI"],
  "Full Stack Developer": [
    "SciQ-AI",
    "Student Leave Application Portal",
    "Khata Shield",
  ],
  "Machine Learning Engineer": [
    "DarkPattern Court",
    "Sentinel",
    "Auto-Email-Ticket-Categorizer",
  ],
  "Software Developer": [
    "LoadFlow",
    "Student Leave Application Portal",
    "Khata Shield",
  ],
  "Backend Engineer": ["AgentMesh", "SciQ-AI", "Sentinel"],
};

export const resumeFilters = Object.entries(resumeProjects).map(
  ([label, names]) => ({
    label,
    items: names.map((name) => {
      const project = projects.find((item) => item.name === name);
      if (!project) throw new Error(`Unknown project in ${label}: ${name}`);
      return project;
    }),
  }),
);
