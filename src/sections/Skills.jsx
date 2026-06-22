import { useState } from "react";
import {
  ChevronDown,
  Layout,
  Server,
  Wrench,
  Database,
  Library,
  Brain,
} from "lucide-react";

const skillCategories = [
  {
    id: "frontend",
    title: "Front-End",
    icon: Layout,
    skills: [
      {
        name: "HTML5",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      },
      {
        name: "CSS3",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      },
      {
        name: "Tailwind",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
      },
      {
        name: "JavaScript",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      },
      {
        name: "TypeScript",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      },
      {
        name: "React",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },
      {
        name: "Next.js",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
      },
    ],
  },
  {
    id: "backend",
    title: "Back-End",
    icon: Server,
    skills: [
      {
        name: "Node.js",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      },
      {
        name: "Express",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
      },
      {
        name: "Nest.js",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg",
      },
      {
        name: "PHP",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
      },
    ],
  },
  {
    id: "database",
    title: "Banco de Dados",
    icon: Database,
    skills: [
      {
        name: "MySQL",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
      },
      {
        name: "PostgreSQL",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
      },
      {
        name: "MongoDB",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      },
      {
        name: "Prisma ORM",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prisma/prisma-original.svg",
      },
    ],
  },
  {
    id: "libraries",
    title: "Bibliotecas",
    icon: Library,
    skills: [
      {
        name: "Zustand",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/zustand/zustand-original.svg",
      },
      {
        name: "React Hook Form",
        svg: "https://react-hook-form.com/images/logo/react-hook-form-logo-only.png",
      },
      {
        name: "React Query",
        svg: "https://files.svgcdn.io/logos/react-query-icon.png",
      },
      {
        name: "Zod",
        svg: "https://assets.streamlinehq.com/image/private/w_300,h_300,ar_1/f_auto/v1/icons/5/zod-jxeoj68ny4h94671educq4.png/zod-xe0a17we1j8ox6lns9ruf.png?_a=DATAiZAAZAA0",
      },
      {
        name: "Shadcn UI",
        svg: "https://images.seeklogo.com/logo-png/51/2/shadcn-ui-logo-png_seeklogo-519786.png",
      },
    ],
  },
  {
    id: "tools",
    title: "Ferramentas & DevOps",
    icon: Wrench,
    skills: [
      {
        name: "Git",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      },
      {
        name: "GitHub",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
      },
    ],
  },
  {
    id: "softskills",
    title: "Soft Skills",
    icon: Brain,
    skills: [
      {
        name: "Comunicação",
      },
      {
        name: "Trabalho em Equipe",
      },
      {
        name: "Resolução de Problemas",
      },
      {
        name: "Liderança",
      },
      {
        name: "Adaptabilidade",
      },
      {
        name: "Inteligência Emocional",
      },
      {
        name: "Gestão de Tempo",
      },
      {
        name: "Pensamento Crítico",
      },
    ],
  },
];

export const Skills = () => {
  const [openCategory, setOpenCategory] = useState("frontend");

  const toggleCategory = (id) => {
    setOpenCategory((prev) => (prev === id ? null : id));
  };

  return (
    <section id="skills" className="py-32 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-12">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Habilidades
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-4 animate-fade-in animation-delay-100 text-secondary-foreground">
            Tecnologias que
            <span className="font-serif italic font-normal text-white">
              {" "}
              eu domino.
            </span>
          </h2>
        </div>

        {/* Dropdowns / Accordion - Versão Compacta */}
        <div className="max-w-2xl mx-auto space-y-3">
          {skillCategories.map((category, idx) => {
            const isOpen = openCategory === category.id;

            return (
              <div
                key={category.id}
                className="glass rounded-xl border border-border overflow-hidden animate-fade-in transition-all duration-300 hover:border-primary/30"
                style={{ animationDelay: `${(idx + 1) * 150}ms` }}
              >
                {/* Header Slim */}
                <button
                  onClick={() => toggleCategory(category.id)}
                  className="w-full flex items-center justify-between p-4 text-left focus:outline-none bg-surface/30 hover:bg-surface/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <category.icon
                      className={`w-5 h-5 transition-colors duration-300 ${isOpen ? "text-primary" : "text-muted-foreground"}`}
                    />
                    <h3
                      className={`text-base font-medium transition-colors duration-300 ${isOpen ? "text-primary" : "text-foreground"}`}
                    >
                      {category.title}
                    </h3>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-muted-foreground transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {/* Content (Tags/Pills de Tecnologias) */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="p-4 pt-0 border-t border-border/50 bg-background/30">
                      <div className="flex flex-wrap gap-3 pt-4">
                        {category.skills.map((tech, techIdx) => (
                          <div
                            key={techIdx}
                            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border/50 hover:border-primary/50 transition-colors group"
                          >
                            {tech.svg && (
                              <img
                                src={tech.svg}
                                alt={tech.name}
                                // Adicionada a verificação para colocar o "invert" caso seja o GitHub
                                className={`w-5 h-5 object-contain group-hover:scale-110 transition-transform duration-300 ${
                                  tech.name === "GitHub" ? "invert" : ""
                                }`}
                                onError={(e) => {
                                  e.currentTarget.style.display = "none";
                                }}
                              />
                            )}

                            <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                              {tech.name}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
