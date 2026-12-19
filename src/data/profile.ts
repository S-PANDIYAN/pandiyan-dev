export const profile = {
  name: "Pandiyan S",
  role: "AI/ML Engineer",
  location: "Coimbatore, Tamil Nadu",
  available: true,
  email: "pandiyanshanmugam3105@gmail.com",
  github: "https://github.com/S-PANDIYAN",
  linkedin: "https://linkedin.com/in/pandiyan-s-947239293",
  leetcode: "https://leetcode.com/u/Pandiyan_ML",
  resume: "/resume.pdf",
  interests: ["Writing Tamil poems", "Exploring tech", "Gaming"],
  skills: [
    {
      name: "Code",
      tools: "Python, SQL",
      note: "I use Python to build services and SQL to query the data behind them.",
    },
    {
      name: "Backend",
      tools: "FastAPI, Flask, REST, WebSocket",
      note: "Sentinel streams video processing updates to the browser over WebSocket.",
    },
    {
      name: "Data",
      tools: "PostgreSQL, pgvector, SQLite, MySQL, MongoDB",
      note: "SciQ-AI uses pgvector to find passages relevant to a question.",
    },
    {
      name: "AI / ML",
      tools: "PyTorch, scikit-learn, LangChain, RAG, LLMs",
      note: "I build research assistants and systems where AI agents work together.",
    },
    {
      name: "Vision",
      tools: "YOLOv8, DeepSORT, OpenCV, optical flow",
      note: "In Sentinel, I combine detection and tracking to follow people across frames.",
    },
    {
      name: "Messaging",
      tools: "Redis, RabbitMQ, pub/sub, message queues",
      note: "AgentMesh queues tasks so agents can pick them up when they come back online.",
    },
    {
      name: "Tooling",
      tools: "Docker, Git, GitHub, TensorRT, Jupyter, VS Code",
      note: "I packaged the SciQ-AI frontend, API and database with Docker.",
    },
  ],
  education: [
    {
      dates: "2023–2027",
      degree: "B.Tech in Artificial Intelligence and Machine Learning",
      school: "Sri Shakthi Institute of Engineering and Technology, Coimbatore",
      result: "CGPA 7.71",
    },
    {
      dates: "2022–2023",
      degree: "Higher Secondary Certificate",
      school: "Government Higher Secondary School, Kedar",
      result: "75%",
    },
  ],
  milestones: [
    {
      title: "Five agents, one protocol",
      story:
        "For AgentMesh, I designed a messaging protocol for five AI agents covering security, code quality, performance, documentation and LLM reasoning.",
    },
    {
      title: "From PDFs to answers",
      story:
        "I built a four-stage pipeline for SciQ-AI. It reads PDFs, splits text into chunks, generates embeddings and stores them for search.",
    },
    {
      title: "A closer look at crowds",
      story:
        "Switching Sentinel to YOLOv8m at 1280px raised average detections from 15.9 to 24.8 per frame.",
    },
  ],
  achievements: [
    {
      type: "Certification",
      title: "Machine Learning Specialization",
      detail:
        "I completed the Machine Learning Specialization by Andrew Ng and DeepLearning.AI on Coursera.",
    },
    {
      type: "LeetCode",
      title: "200+ problems",
      detail:
        "I solved more than 200 data structures and algorithms problems on LeetCode.",
    },
    {
      type: "Published extension",
      title: "ErrorSense",
      detail:
        "I built and published ErrorSense, an extension for Visual Studio Code.",
    },
    {
      type: "Participation",
      title: "Hackathons",
      detail: "I participated in the ISRO Hackathon and Smart India Hackathon.",
    },
  ],
} as const;
