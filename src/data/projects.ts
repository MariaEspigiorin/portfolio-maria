export const projectFilters = [
  "All Projects",
  "Web & UI/UX",
  "Branding",
  "Social Media & Advertising",
  "Packaging",
] as const;

export type ProjectArea = Exclude<(typeof projectFilters)[number], "All Projects">;

export type Project = {
  id: string;
  slug: string;
  title: string;
  category: string;
  type: string;
  image: string;
  cover: string;
  gallery: string[];
  description: string;
  areas: ProjectArea[];
};

export const projects: Project[] = [
  {
    id: "01",
    slug: "farbenblind",
    title: "Farbenblind",
    category: "Branding",
    type: "Identidade Visual",
    image: "/projects/farbenblind-1.jpg",
    cover: "/projects/farbenblind-1.jpg",
    gallery: ["/projects/farbenblind-2.jpeg", "/projects/farbenblind-3.jpeg"],
    description:
      "Identidade visual e direção de arte para cervejaria artesanal.",
    areas: ["Branding", "Packaging"],
  },
  {
    id: "02",
    title: "Tropdan",
    slug: "tropdan",
    category: "Web Design",
    type: "Website & E-commerce",
    image: "/projects/tropdan-1.png",
    cover: "/projects/tropdan-1.png",
    gallery: ["/projects/tropdan-2.png", "/projects/tropdan-3.png"],
    description:
      "Presença digital para uma marca de alimentos derivados da banana.",
    areas: ["Web & UI/UX", "Social Media & Advertising"],
  },
  {
    id: "03",
    title: "Martial Spirit",
    slug: "martial-spirit",
    category: "Game Design",
    type: "UI/UX & Narrativa",
    image: "/projects/martial-spirit-1.png",
    cover: "/projects/martial-spirit-1.png",
    gallery: ["/projects/martial-spirit-2.png", "/projects/martial-spirit-3.png"],
    description: "RPG educacional inspirado nos valores do Karate-Do.",
    areas: ["Web & UI/UX"],
  },
  {
    id: "04",
    title: "Portfolio",
    slug: "portfolio",
    category: "UI Design",
    type: "Front-end",
    image: "/projects/portfolio-1.png",
    cover: "/projects/portfolio-1.png",
    gallery: ["/projects/portfolio-2.png", "/projects/portfolio-3.png"],
    description: "Portfólio pessoal com foco em design, branding e tecnologia.",
    areas: ["Web & UI/UX"],
  },
  {
    id: "05",
    title: "Structra",
    slug: "structra",
    category: "Full Stack",
    type: "Produto Digital · Sistema",
    image: "/projects/structra.png",
    cover: "/projects/structra.png",
    gallery: ["/projects/structra.png", "/projects/structra.png"],
    description:
      "Plataforma de produtividade e gestão de rotina com agenda, tarefas, recorrência e análise de tempo.",
    areas: ["Web & UI/UX"],
  },
];
