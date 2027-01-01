export const profiles = [
  {
    name: "GitHub",
    handle: "@CrispenGari",
    url: "https://github.com/CrispenGari",
    description: "Source code and repositories",
    key: "github",
  },
  {
    name: "Google Scholar",
    handle: "Research profile",
    url: "https://scholar.google.com/citations?user=NlqEWgUAAAAJ",
    description: "Publications and citations",
    key: "scholar",
  },
  {
    name: "LinkedIn",
    handle: "Professional profile",
    url: "https://www.linkedin.com/in/tinashe-crispen-garidzira-34437720b/",
    description: "Research and career updates",
    key: "linkedin",
  },
  {
    name: "ORCID",
    handle: "0009-0003-4850-1568",
    url: "https://orcid.org/0009-0003-4850-1568",
    description: "Researcher identifier",
    key: "orcid",
  },
  {
    name: "PyPI",
    handle: "@crispengari",
    url: "https://pypi.org/user/crispengari/",
    description: "Published Python packages",
    key: "pypi",
  },
  {
    name: "Kaggle",
    handle: "@crispen5gar",
    url: "https://www.kaggle.com/crispen5gar",
    description: "Datasets and experiments",
    key: "kaggle",
  },
  {
    name: "X",
    handle: "@crispengari_",
    url: "https://x.com/crispengari_",
    description: "Updates and conversations",
    key: "x",
  },
  {
    name: "Instagram",
    handle: "@crispen_gari_",
    url: "https://www.instagram.com/crispen_gari_/",
    description: "Life beyond the code",
    key: "instagram",
  },
  {
    name: "Facebook",
    handle: "Crispen Gari",
    url: "https://www.facebook.com/crispen.gari",
    description: "Social profile",
    key: "facebook",
  },
  {
    name: "Portfolio",
    handle: "crispengari.com",
    url: "https://crispengari.com",
    description: "More of my development work",
    key: "portfolio",
  },
] as const;

export const packages = [
  {
    name: "dataloom",
    kind: "Database / ORM",
    description:
      "A Python ORM built from scratch for SQLite, PostgreSQL and MySQL.",
    docs: "https://dataloom-py.readthedocs.io/en/latest/",
    pypi: "https://pypi.org/project/dataloom/",
    install: "pip install dataloom",
    symbol: "database",
  },
  {
    name: "helperfns",
    kind: "Machine learning",
    description:
      "Utilities for text processing, tabular output and model visualisation.",
    docs: "https://helperfns.readthedocs.io/en/stable/index.html",
    pypi: "https://pypi.org/project/helperfns/",
    install: "pip install helperfns",
    symbol: "tools",
  },
  {
    name: "pigmenta",
    kind: "Data visualisation",
    description: "Curated colour palettes for Python charts and figures.",
    docs: "https://pigmenta.readthedocs.io/en/latest/",
    pypi: "https://pypi.org/project/pigmenta/",
    install: "pip install pigmenta",
    symbol: "palette",
  },
] as const;

export type Category = "Medical AI" | "Agriculture" | "Software";
export const projects: {
  name: string;
  category: Category;
  description: string;
  tags: string[];
  url: string;
  action: string;
  symbol: string;
}[] = [
  {
    name: "PairScaleNet",
    category: "Medical AI",
    description:
      "My compact convolutional architecture for image classification, with Small and Large variants and medical-image pretrained weights.",
    tags: ["PyTorch", "Computer vision", "Transfer learning"],
    url: "https://github.com/CrispenGari/PairScaleNet",
    action: "Research repository",
    symbol: "layers",
  },
  {
    name: "PairScaleNet Medical Atlas",
    category: "Medical AI",
    description:
      "A medical image classification dataset that brings together images across 233 labels for model pretraining and research.",
    tags: ["Kaggle", "233 classes", "ImageFolder"],
    url: "https://www.kaggle.com/datasets/crispen5gar/pairscalenet-medical-atlas",
    action: "Explore dataset",
    symbol: "database",
  },
  {
    name: "NephroScan",
    category: "Medical AI",
    description:
      "A mobile research prototype exploring deep learning for kidney stone detection in medical images.",
    tags: ["Mobile AI", "Deep learning", "REST API"],
    url: "https://github.com/CrispenGari/NephroScan",
    action: "View project",
    symbol: "health",
  },
  {
    name: "MangoWatch",
    category: "Agriculture",
    description:
      "A mobile vision application for identifying signs of disease in mango images using MobileNetV3.",
    tags: ["React Native", "MobileNetV3", "Computer vision"],
    url: "https://github.com/CrispenGari/MangoWatch",
    action: "View project",
    symbol: "plant",
  },
  {
    name: "Eggonomics",
    category: "Agriculture",
    description:
      "A mobile application for predicting poultry egg production with machine learning and a GraphQL API.",
    tags: ["GraphQL", "React Native", "Python"],
    url: "https://github.com/CrispenGari/eggonomics",
    action: "View project",
    symbol: "plant",
  },
  {
    name: "AskMe",
    category: "Software",
    description:
      "A location-based social application with a React Native client and a tRPC backend.",
    tags: ["TypeScript", "tRPC", "React Native"],
    url: "https://github.com/CrispenGari/askme",
    action: "View project",
    symbol: "code",
  },
  {
    name: "Blackjack",
    category: "Software",
    description:
      "A real-time multiplayer web and mobile game built with a typed API.",
    tags: ["Next.js", "React Native", "tRPC"],
    url: "https://github.com/CrispenGari/blackjack",
    action: "View project",
    symbol: "code",
  },
];

export const skills = [
  {
    title: "Artificial intelligence",
    values: [
      "Python",
      "PyTorch",
      "TensorFlow",
      "scikit-learn",
      "OpenCV",
      "Hugging Face",
    ],
  },
  {
    title: "Web & mobile",
    values: [
      "TypeScript",
      "React",
      "React Native",
      "Next.js",
      "Vue",
      "Flutter",
    ],
  },
  {
    title: "Backend & APIs",
    values: ["GraphQL", "tRPC", "Node.js", "Fastify", "Django", "Flask"],
  },
  {
    title: "Data & tooling",
    values: [
      "PostgreSQL",
      "MySQL",
      "SQLite",
      "MongoDB",
      "Firebase",
      "Docker",
      "Git",
      "C++",
      "Java",
    ],
  },
] as const;
