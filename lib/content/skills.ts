export type SkillStage = "Learning" | "Using" | "Comfortable";

export type Skill = {
  name: string;
  stage: SkillStage;
  note: string;
  category: string;
};

export const skillContent: Skill[] = [
  {
    name: "Laravel",
    stage: "Using",
    note: "Used in simple NoSQL experiments",
    category: "Full Stack",
  },
  {
    name: "TypeScript/JavaScript",
    stage: "Learning",
    note: "Learning to apply types gradually in projects",
    category: "Full Stack",
  },
  {
    name: "React / Next.js",
    stage: "Using",
    note: "Used in personal projects and this portfolio",
    category: "Frontend",
  },
  {
    name: "Tailwind CSS",
    stage: "Comfortable",
    note: "Used to build responsive layouts and components",
    category: "Frontend",
  },
  {
    name: "Node.js/Bun",
    stage: "Using",
    note: "Exploring backend fundamentals and APIs",
    category: "Backend",
  },
  {
    name: "Python",
    stage: "Using",
    note: "Used for coursework and data experiments",
    category: "Backend",
  },
  {
    name: "PostgreSQL",
    stage: "Learning",
    note: "Learning relational databases and basic queries",
    category: "Database",
  },
  {
    name: "MySQL",
    stage: "Learning",
    note: "Learning relational databases and basic queries",
    category: "Database",
  },
  {
    name: "PyTorch",
    stage: "Using",
    note: "Used in machine learning projects and experiments",
    category: "Machine Learning",
  },
  {
    name: "TensorFlow",
    stage: "Learning",
    note: "Exploring deep learning frameworks and models",
    category: "Machine Learning",
  },
  {
    name: "Java",
    stage: "Learning",
    note: "Learning core programming and Android basics",
    category: "Mobile Development",
  },
  {
    name: "Vue.js",
    stage: "Using",
    note: "Built a travel agency landing page with it",
    category: "Frontend",
  },
  {
    name: "HTML/CSS",
    stage: "Comfortable",
    note: "Foundation for building web layouts and styling",
    category: "Frontend",
  },
  {
    name: "PHP",
    stage: "Using",
    note: "Built a news web app with native PHP",
    category: "Full Stack",
  },
  {
    name: "FastAPI",
    stage: "Using",
    note: "Served ML models and scraping APIs for projects",
    category: "Backend",
  },
  {
    name: "NestJS",
    stage: "Using",
    note: "Built the point of sale system backend",
    category: "Backend",
  },
  {
    name: "REST API",
    stage: "Using",
    note: "Designed and consumed APIs across several projects",
    category: "Backend",
  },
  {
    name: "System & Database Design",
    stage: "Using",
    note: "Designed schemas for POS and crawler systems",
    category: "Database",
  },
  {
    name: "NLP",
    stage: "Comfortable",
    note: "Used for emotion recognition and CLO alignment research",
    category: "Machine Learning",
  },
  {
    name: "Computer Vision",
    stage: "Using",
    note: "Used for facial emotion recognition in Inflow",
    category: "Machine Learning",
  },
  {
    name: "Hugging Face",
    stage: "Using",
    note: "Deployed models and spaces for ML projects",
    category: "Machine Learning",
  },
  {
    name: "Gradio",
    stage: "Using",
    note: "Built demos and interfaces for ML models",
    category: "Machine Learning",
  },
  {
    name: "LangChain",
    stage: "Using",
    note: "Built RAG pipelines for hoax detection",
    category: "AI / LLM",
  },
  {
    name: "LLM & RAG",
    stage: "Using",
    note: "Retrieval-augmented generation for fact checking",
    category: "AI / LLM",
  },
  {
    name: "Pandas",
    stage: "Using",
    note: "Used for data analysis and preprocessing",
    category: "Data",
  },
  {
    name: "Data Analysis",
    stage: "Using",
    note: "Analyzed and visualized air quality data",
    category: "Data",
  },
  {
    name: "Streamlit",
    stage: "Using",
    note: "Built data dashboards for analysis projects",
    category: "Data",
  },
  {
    name: "Data Mining",
    stage: "Using",
    note: "Used for feature extraction in hoax detection",
    category: "Data",
  },
  {
    name: "ETL Pipeline",
    stage: "Using",
    note: "Built crawler-to-dashboard data pipelines",
    category: "Data",
  },
  {
    name: "Web Scraping",
    stage: "Using",
    note: "Crawled news and report sites with FireCrawl",
    category: "Data",
  },
  {
    name: "Figma",
    stage: "Comfortable",
    note: "Designed UI/UX for web and mobile projects",
    category: "Design",
  },
  {
    name: "UI/UX Design",
    stage: "Using",
    note: "Designed user flows and interfaces for apps",
    category: "Design",
  },
];
