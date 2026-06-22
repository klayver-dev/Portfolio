import { useState } from "react";
import {
  Award,
  ExternalLink,
  Calendar,
  Clock,
  Check,
  ChevronDown,
} from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";

const certificates = [
  {
    title: "HTML",
    issuer: "Cod3r",
    date: "2025",
    category: "Frontend",
    link: "https://escola.formacao.dev/certificado/123e83eb-ba45-41a5-b812-44e8fc64fa2e",
    image: "/public/certificados/html.jpg",
    technologies: ["HTML5", "Web Semântica"],
  },
  {
    title: "CSS",
    issuer: "Cod3r",
    date: "2026",
    category: "Frontend",
    link: "https://escola.formacao.dev/certificado/ac776603-a40e-4759-a9a9-03b3c4296df8",
    image: "/public/certificados/css.jpg",
    technologies: ["CSS3", "Flexbox", "Grid Layout"],
  },
  {
    title: "JavaScript",
    issuer: "Cod3r",
    date: "2026",
    category: "Frontend",
    link: "https://escola.formacao.dev/certificado/a1d8a77f-e1bf-4157-ba43-d0aa1a75716b",
    image: "/public/certificados/js.jpg",
    technologies: ["JavaScript ES6+", "DOM", "Async/Await"],
  },
  {
    title: "TypeScript",
    issuer: "Cod3r",
    date: "2026",
    category: "Frontend",
    link: "https://escola.formacao.dev/certificado/3b88cf01-3170-4e41-b428-e1bd45c7b5f5",
    image: "/public/certificados/ts.jpg",
    technologies: ["TypeScript", "Interfaces", "Generics"],
  },
  {
    title: "React.js & Next.js",
    issuer: "Cod3r",
    date: "2026",
    category: "Frontend",
    link: "https://escola.formacao.dev/certificado/d846cecf-81ca-4298-8a0b-ac7ae266e5fc",
    image: "/public/certificados/react.jpg",
    technologies: ["React.js", "Next.js", "SSR", "Hooks"],
  },
  {
    title: "Terminal",
    issuer: "Cod3r",
    date: "2026",
    category: "Ferramentas",
    link: "https://escola.formacao.dev/certificado/5ceffd03-5c81-4f51-8ccc-dab62e39d5e2",
    image: "/public/certificados/terminal.jpg",
    technologies: ["Terminal", "Bash", "Comandos CLI"],
  },
  {
    title: "Git & GitHub",
    issuer: "Cod3r",
    date: "2026",
    category: "Ferramentas",
    link: "https://escola.formacao.dev/certificado/380c90c3-b5e1-48ec-b3f0-819bb14370fa",
    image: "/public/certificados/github.jpg",
    technologies: ["Git", "GitHub", "Versionamento"],
  },
  {
    title: "Front end moderno",
    issuer: "Cod3r",
    date: "2026",
    category: "Frontend",
    link: "https://escola.formacao.dev/certificado/8520e3d6-3dc3-436a-8cc8-b7a9aeff01f5",
    image: "/public/certificados/front-end-moderno.jpg",
    technologies: ["Webpack", "Gulp", "Projetos Reais"],
  },
  {
    title: "Node.js",
    issuer: "Cod3r",
    date: "2026",
    category: "Backend",
    link: "https://escola.formacao.dev/certificado/60714e12-bad7-4503-85b4-8069aaacf3b1",
    image: "/public/certificados/node.jpg",
    technologies: ["Node.js", "Express", "REST API"],
  },
  {
    title: "Banco de dados Relacional",
    issuer: "Cod3r",
    date: "2026",
    category: "Banco de dados", // Ajustado para gerar o filtro automaticamente
    link: "https://escola.formacao.dev/certificado/2a1df543-c6b8-434a-bccd-06674de95280",
    image: "/public/certificados/sql.jpg",
    technologies: ["SQL", "Supabase", "PostgreSQL"],
  },
];

const categories = [
  "Todos",
  ...new Set(certificates.map((cert) => cert.category)),
];

export const Certificates = () => {
  const [activeFilter, setActiveFilter] = useState("Todos");
  const [showAll, setShowAll] = useState(false);

  // Filtra os certificados com base na categoria ativa
  const filteredCertificates = certificates.filter((cert) =>
    activeFilter === "Todos" ? true : cert.category === activeFilter,
  );

  // Aplica o limite inicial de 8 itens se showAll for falso
  const visibleCertificates = showAll
    ? filteredCertificates
    : filteredCertificates.slice(0, 8);

  const handleFilterChange = (category) => {
    setActiveFilter(category);
    setShowAll(false); // Reseta para ocultar o excedente ao trocar de aba
  };

  return (
    <section id="certificates" className="py-24 relative overflow-hidden">
      {/* Brilhos de Fundo */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-x-1/2" />
      <div className="absolute bottom-1/3 right-0 w-80 h-80 bg-highlight/5 rounded-full blur-3xl translate-x-1/2" />

      <div className="container mx-auto px-6 relative z-10 max-w-7xl">
        {/* Cabeçalho da Seção */}
        <div className="text-center mx-auto max-w-3xl mb-12">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Qualificações
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Meus{" "}
            <span className="font-serif italic font-normal text-white">
              certificados.
            </span>
          </h2>

          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            Especializações e certificações que conquistei através de projetos e
            estudos contínuos.
          </p>
        </div>

        {/* Badges de Filtro */}
        <div className="flex flex-wrap justify-center gap-3 mb-16 animate-fade-in animation-delay-300">
          {categories.map((category, idx) => {
            const isActive = activeFilter === category;
            return (
              <button
                key={idx}
                onClick={() => handleFilterChange(category)}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-500 border flex items-center gap-2 group ${
                  isActive
                    ? "bg-primary text-primary-foreground border-primary shadow-[0_0_20px_rgba(var(--primary-rgb),0.4)] scale-105"
                    : "bg-surface/40 backdrop-blur-sm text-muted-foreground border-border/50 hover:border-primary/50 hover:text-primary"
                }`}
              >
                {isActive && (
                  <Check className="w-4 h-4 animate-in zoom-in duration-300" />
                )}
                {category}
              </button>
            );
          })}
        </div>

        {/* Grid de Certificados */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {visibleCertificates.map((cert, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl border border-border hover:border-primary/40 transition-all duration-500 animate-fade-in flex flex-col h-full overflow-hidden"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              <div className="relative aspect-video overflow-hidden border-b border-border/50 bg-surface/50">
                {cert.image ? (
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                ) : (
                  <div className="flex items-center justify-center w-full h-full bg-surface">
                    <Award className="w-10 h-10 text-muted-foreground/30" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-70" />
                <div className="absolute top-3 right-3 z-10">
                  <span className="px-3 py-1 bg-background/60 backdrop-blur-md rounded-full text-[10px] uppercase tracking-wider font-bold border border-white/10 text-foreground shadow-sm">
                    {cert.category}
                  </span>
                </div>
              </div>

              <div className="p-5 flex flex-col flex-grow">
                <div className="flex-grow">
                  <h3 className="text-lg font-bold leading-tight mb-1 group-hover:text-primary transition-colors line-clamp-2">
                    {cert.title}
                  </h3>
                  <p className="text-muted-foreground text-sm font-medium mb-4">
                    {cert.issuer}
                  </p>

                  {/* Badges de Tecnologia */}
                  {cert.technologies && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {cert.technologies.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 bg-primary/5 border border-primary/10 text-[11px] font-medium rounded-md text-muted-foreground hover:border-primary/30 hover:text-primary transition-all"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground font-semibold">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {cert.date}
                    </div>
                    {cert.duration && (
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {cert.duration}
                      </div>
                    )}
                  </div>
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs font-bold text-muted-foreground hover:text-primary transition-colors group/link"
                  >
                    Credencial
                    <ExternalLink className="w-3 h-3 group-hover/link:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Botão Ver Mais baseado na contagem filtrada */}
        {!showAll && filteredCertificates.length > 8 && (
          <div className="text-center mt-12 animate-fade-in">
            <AnimatedBorderButton onClick={() => setShowAll(!showAll)}>
              Ver mais certificados
              <ChevronDown className="w-4 h-4 ml-1" />
            </AnimatedBorderButton>
          </div>
        )}

        {filteredCertificates.length === 0 && (
          <div className="text-center text-muted-foreground py-12 animate-fade-in">
            Nenhum certificado encontrado para esta categoria.
          </div>
        )}
      </div>
    </section>
  );
};
