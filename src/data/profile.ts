export const profile = {
  name: "Shubham Misra",
  role: "AI Engineer",
  company: "Tech Mahindra",
  email: "shubhammisra936@gmail.com",
  githubUser: "Sam-Orion",
  leetcodeUser: "samOrion",
  links: {
    github: "https://github.com/Sam-Orion",
    linkedin: "https://www.linkedin.com/in/shubhammisra09/",
    leetcode: "https://leetcode.com/u/samOrion/",
  },
  intro:
    "AI engineer. I build RAG pipelines, LLM agents and full-stack AI products that hold up outside the demo.",
  now: [
    "building multi-agent RAG on Azure",
    "AI engineer at Tech Mahindra",
    "shipping GridSim and OpenBrain on the side",
    "reading about retrieval failure modes",
  ],
  approach:
    "I care about what a system does when it does not know. So I build retrieval with a groundedness gate, a confidence gate, and consent before it goes to the web.",
} as const;

export type Experiment = {
  id: string;
  meta: string;
  title: string;
  blurb: string;
  stack: string[];
  href?: string;
  hrefLabel?: string;
  colors: string;
};

export const experiments: Experiment[] = [
  {
    id: "exp-04",
    meta: "Tech Mahindra · 2026",
    title: "Multi-Agent RAG Assistant",
    blurb:
      "A three-service document Q&A system. Four-tier retrieval merged with Reciprocal Rank Fusion, a groundedness gate, and a confidence gate that asks consent before researching the web.",
    stack: ["Azure AI Search", "Azure OpenAI", "FastAPI", "React"],
    colors: "#d6168f,#ff8a3d,#8a4dff",
  },
  {
    id: "exp-03",
    meta: "Tech Mahindra · 2025",
    title: "Indic-language NLP pipeline",
    blurb:
      "Served 800+ concurrent requests across 10+ Indic languages at sub-100ms latency, using a Python NLP pipeline and a pruned LLaMA-3.2-3B.",
    stack: ["Python", "LLaMA-3.2-3B", "NLP"],
    colors: "#e2461a,#ffd23d,#ff2e88",
  },
  {
    id: "exp-02",
    meta: "Tech Mahindra · 2025",
    title: "Automotive agent and CAD RAG",
    blurb:
      "A LangChain tool-calling agent reached 95% command accuracy over 500+ scenarios and cut manual intervention by 40%. A multimodal RAG pipeline over 10,000+ CAD and PDF specs cut fixture design cycles by 60%.",
    stack: ["LangChain", "Tool calling", "Multimodal RAG"],
    colors: "#0a8f68,#c6ff3d,#00b7ff",
  },
  {
    id: "exp-01",
    meta: "Personal · April 2026",
    title: "GridSim",
    blurb:
      "A real-time grid digital twin that serves live LSTM and Transformer inference over WebSockets, with scenario analysis and a ten-file pytest suite across five backend components.",
    stack: ["FastAPI", "PyTorch", "Redis", "TimescaleDB", "React"],
    href: "https://github.com/Sam-Orion/GridSim",
    hrefLabel: "view the source",
    colors: "#7a22e6,#2ad4ff,#ff3da8",
  },
  {
    id: "exp-00",
    meta: "Personal · April 2026",
    title: "OpenBrain",
    blurb:
      "A second-brain app with optimistic UI and semantic search, plus read-only sharing secured by Supabase Auth and row-level security.",
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    href: "https://github.com/Sam-Orion/OpenBrain",
    hrefLabel: "view the source",
    colors: "#c4127f,#ffb020,#6a3cff",
  },
];

export const path = [
  {
    when: "Jul 2026 – now",
    title: "AI Engineer, Tech Mahindra",
    sub: "Bangalore. Multi-agent RAG on Azure.",
  },
  {
    when: "May – Jul 2025",
    title: "Software Engineering Intern (AI/ML), Tech Mahindra",
    sub: "Pune. NLP, tool-calling agents and multimodal RAG.",
  },
  {
    when: "2022 – 2026",
    title: "B.Tech Electrical Engineering, minor in AI",
    sub: "National Institute of Technology, Delhi.",
  },
];

export const tools = [
  "Python",
  "PyTorch",
  "LangChain",
  "RAG",
  "FastAPI",
  "Azure OpenAI",
  "Azure AI Search",
  "TypeScript",
  "React",
  "Next.js",
  "PostgreSQL",
  "Docker",
];

export const certifications = [
  "AWS Certified Cloud Practitioner",
  "AWS Certified Generative AI Professional",
  "Microsoft Fabric Data Engineer (DP-700)",
  "Microsoft Cloud and AI Security Engineer (SC-500)",
];

export const sections = [
  { id: "top", label: "intro" },
  { id: "about", label: "approach" },
  { id: "work", label: "experiments" },
  { id: "path", label: "path" },
  { id: "keys", label: "tools" },
  { id: "activity", label: "activity" },
  { id: "contact", label: "contact" },
];
