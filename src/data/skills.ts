// Skills shown in the Toolkit section. Entries come from the supplied CV (public/resume) or a
// project's stack; ZeroMQ was added at Atik's request and is not yet in the CV.
//
// `primaryStack` is the highlighted focus: it gets its own block at the top of the section,
// and the matching items are listed first and marked in their groups.
// Everything else is shown as secondary. Edit freely; the section renders these lists as-is.

export interface PrimarySkill {
  name: string;
  /** Short, factual description of what the technology is. Not a proficiency claim. */
  kind: string;
}

export const primaryStack: PrimarySkill[] = [
  { name: "C#", kind: "Language" },
  { name: ".NET", kind: "Platform" },
  { name: "Java", kind: "Language" },
  { name: "Spring Boot", kind: "Backend framework" },
  { name: "Angular", kind: "Frontend framework" },
  { name: "Apache Kafka", kind: "Event streaming" },
  { name: "ZeroMQ", kind: "Messaging library" },
];

const primaryNames = new Set(primaryStack.map((skill) => skill.name));

export interface SkillGroup {
  id: string;
  label: string;
  summary: string;
  items: { name: string; core: boolean }[];
}

const group = (id: string, label: string, summary: string, names: string[]): SkillGroup => ({
  id,
  label,
  summary,
  // Primary-stack items first, then the rest in the order given.
  items: [...names]
    .sort((a, b) => Number(primaryNames.has(b)) - Number(primaryNames.has(a)))
    .map((name) => ({ name, core: primaryNames.has(name) })),
});

export const skillGroups: SkillGroup[] = [
  group("languages", "Languages", "What I write code in.", [
    "C#", "Java", "Python", "TypeScript", "JavaScript", "SQL", "PHP", "R", "C++",
  ]),
  group("backend", "Backend & Web", "Services, interfaces and the APIs between them.", [
    ".NET", "Spring Boot", "Angular", "WinForms", "REST API design", "FastAPI", "Django / DRF", "Flask", "React", "Next.js",
  ]),
  group("messaging", "Messaging & Infrastructure", "How services talk to each other and ship.", [
    "Apache Kafka", "ZeroMQ", "Docker", "Git", "Postman",
  ]),
  group("data", "Databases", "Where the data lives.", [
    "SQL Server", "MySQL", "Vector databases",
  ]),
  group("ml", "Machine Learning", "Models for sequential and relational data.", [
    "PyTorch", "PyTorch Geometric", "scikit-learn", "GCN", "LSTM / TCN", "Transformers", "Time-series forecasting", "Pandas / NumPy",
  ]),
  group("ai", "AI & Automation", "Putting language models to work inside real software.", [
    "LLM integration", "RAG", "Prompt engineering", "n8n", "Ollama", "OpenRouter API",
  ]),
];
