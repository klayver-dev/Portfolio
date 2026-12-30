import { useState, useEffect } from "react";
import {
  ArrowUpRight,
  Github,
  ChevronLeft,
  ChevronRight,
  X,
  Maximize2,
} from "lucide-react";
import { ExpandableText } from "@/components/ExpandableText";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";

const projects = [
  {
    title: "Catálogo Defsilk",
    description:
      "Catálogo online da Defsilk, que vende embalagens personalizadas. O cliente monta o pedido no site e envia pelo WhatsApp.",
    details: [
      "O que construí: a loja, com busca, categorias e carrinho; o painel, com produtos, categorias e orçamentos com link público e PDF; e a API que atende os dois.",
      "O desafio: o carrinho fica salvo no navegador, então o preço ou a disponibilidade de um produto pode mudar antes de o cliente enviar o pedido.",
      "A solução: o site confere o carrinho com a API ao abrir e antes do envio. Remove o que saiu do catálogo, atualiza os preços e avisa o cliente.",
    ],
    images: [
      "/projects/defsilk-admin-products.jpg",
      "/projects/defsilk-admin-edit.jpg",
      "/projects/defsilk-admin-categories.jpg",
      "/projects/defsilk-home.jpg",
      "/projects/defsilk-product.jpg",
    ],
    tags: [
      {
        name: "Next.js",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
      },
      {
        name: "TypeScript",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      },
      {
        name: "Tailwind",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
      },
      {
        name: "Node.js",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      },
      {
        name: "Express",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
      },
      {
        name: "Prisma",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg",
      },
      {
        name: "PostgreSQL",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
      },
    ],
    link: "https://defsilkembalagens.vercel.app",
    github: "https://github.com/klayver-dev/front-catalogo-defsilk",
  },
  {
    title: "Ordem dos livros",
    description:
      "Projeto de estudo: site que mostra a ordem de leitura de séries de livros, para quem não sabe por qual começar.",
    details: [
      "O que construí: páginas de séries e de autores ligadas entre si, em SvelteKit, com a lista de livros na ordem de leitura. Hoje reúne 3 séries e 16 livros.",
      "O desafio: dar uma página própria a cada série e a cada autor, com biografias longas e formatadas.",
      "A solução: rotas dinâmicas montam as páginas a partir dos dados, e as biografias são escritas em Markdown. Para incluir uma série, basta adicionar os dados.",
    ],
    images: ["/projects/ordem.jpg"],
    tags: [
      {
        name: "Svelte",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/svelte/svelte-original.svg",
      },
      {
        name: "Tailwind",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
      },
      {
        name: "TypeScript",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      },
      {
        name: "Git",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      },
      {
        name: "GitHub",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
      },
    ],
    link: "https://ordem-dos-livros-br.vercel.app/",
    github: "https://github.com/klayver-dev/ordem-dos-livros",
  },
  {
    title: "Dev store",
    description:
      "Projeto de estudo: loja virtual de demonstração, com o caminho da vitrine até o carrinho. Não processa pagamentos.",
    details: [
      "O que construí: vitrine, busca, página de produto e carrinho em Next.js (App Router), com API própria e layout responsivo.",
      "O desafio: a página inicial buscava os produtos chamando a API do próprio site, uma etapa desnecessária.",
      "A solução: uma camada de dados única, usada pela página inicial e pela API. A busca e o carrinho têm testes automatizados com Cypress.",
    ],
    images: [
      "/projects/devstore-home.jpg",
      "/projects/devstore-product.jpg",
      "/projects/devstore-search.jpg",
    ],
    tags: [
      {
        name: "Next.js",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
      },
      {
        name: "Tailwind",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
      },
      {
        name: "TypeScript",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      },
      {
        name: "Shadcn UI",
        svg: "https://images.seeklogo.com/logo-png/51/2/shadcn-ui-logo-png_seeklogo-519786.png",
      },
      {
        name: "Git",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      },
      {
        name: "GitHub",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
      },
    ],
    link: "https://devstore-web.vercel.app",
    github: "https://github.com/klayver-dev/devstore",
  },
];

const ProjectCard = ({ project, onOpenImage }) => {
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  const nextImage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImgIndex((prev) =>
      prev === project.images.length - 1 ? 0 : prev + 1,
    );
  };

  const prevImage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImgIndex((prev) =>
      prev === 0 ? project.images.length - 1 : prev - 1,
    );
  };

  return (
    <div
      className="group glass rounded-2xl overflow-hidden reveal flex flex-col"
    >
      <div
        className="relative overflow-hidden aspect-video bg-surface/30 flex items-center justify-center cursor-pointer"
        onClick={() => onOpenImage(project.images, currentImgIndex)}
      >
        {project.images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`${project.title} - Imagem ${i + 1}`}
            // AQUI ESTÁ A MUDANÇA: object-fill garante que a imagem ocupe 100% da largura e altura sem cortar nada (estica/achata se necessário).
            className={`absolute inset-0 w-full h-full object-fill transition-all duration-700 ${
              i === currentImgIndex
                ? "opacity-100 group-hover:scale-105 z-0"
                : "opacity-0 z-[-1]"
            }`}
          />
        ))}

        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent opacity-80 z-10 pointer-events-none transition-opacity group-hover:opacity-100" />

        {/* Botões do Carrossel */}
        {project.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              aria-label="Imagem anterior"
              className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full glass opacity-0 group-hover:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100 transition-opacity duration-300 hover:bg-primary hover:text-primary-foreground z-30"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextImage}
              aria-label="Próxima imagem"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full glass opacity-0 group-hover:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100 transition-opacity duration-300 hover:bg-primary hover:text-primary-foreground z-30"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Dots */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-30">
              {project.images.map((_, i) => (
                <div
                  key={i}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === currentImgIndex ? "w-4 bg-white" : "w-1.5 bg-white/50"
                  }`}
                />
              ))}
            </div>
          </>
        )}

        <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 pointer-events-none">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenImage(project.images, currentImgIndex);
            }}
            aria-label={`Ampliar imagem do projeto ${project.title}`}
            className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all pointer-events-auto shadow-lg"
          >
            <Maximize2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="p-6 space-y-4 flex-1 flex flex-col">
        <h3 className="text-xl font-semibold">{project.title}</h3>
        <ExpandableText
          text={project.description}
          details={project.details}
          limit={160}
          className="flex-1"
        />

        {/* Tecnologias */}
        <div className="flex flex-wrap gap-3 pt-2">
          {project.tags.map((tech, techIdx) => (
            <div
              key={techIdx}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border/50 hover:border-primary/50 transition-colors tech-group"
            >
              {tech.svg && (
                <img
                  src={tech.svg}
                  alt={tech.name}
                  className={`w-4 h-4 object-contain transition-transform duration-300 hover:scale-110 ${
                    ["GitHub", "Express", "Prisma"].includes(tech.name) ? "invert" : ""
                  }`}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              )}
              <span className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground">
                {tech.name}
              </span>
            </div>
          ))}
        </div>

        {/* Links sempre visíveis, também no celular */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ver o site do projeto ${project.title}`}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-primary bg-primary text-sm font-medium text-primary-foreground transition-colors duration-300 hover:bg-primary/90"
          >
            Ver site <ArrowUpRight className="w-4 h-4" />
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ver o código do projeto ${project.title}`}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border text-sm font-medium text-foreground transition-colors duration-300 hover:border-primary/50"
          >
            <Github className="w-4 h-4" /> Código
          </a>
        </div>
      </div>
    </div>
  );
};

export const Projects = () => {
  const [lightbox, setLightbox] = useState({
    isOpen: false,
    images: [],
    index: 0,
  });

  useEffect(() => {
    if (lightbox.isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [lightbox.isOpen]);

  const openLightbox = (images, index) => {
    setLightbox({ isOpen: true, images, index });
  };

  const closeLightbox = () => {
    setLightbox({ ...lightbox, isOpen: false });
  };

  const nextLightboxImage = () => {
    setLightbox((prev) => ({
      ...prev,
      index: prev.index === prev.images.length - 1 ? 0 : prev.index + 1,
    }));
  };

  const prevLightboxImage = () => {
    setLightbox((prev) => ({
      ...prev,
      index: prev.index === 0 ? prev.images.length - 1 : prev.index - 1,
    }));
  };

  return (
    <section id="projects" className="py-10 md:py-12 relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mx-auto max-w-3xl mb-10">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase reveal">
            Projetos
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 reveal text-secondary-foreground">
            Projetos que
            <span className="font-serif italic font-normal text-white">
              {" "}
              desenvolvi.
            </span>
          </h2>

          <p className="text-muted-foreground reveal">
            Um catálogo publicado para uma empresa e projetos de estudo, feitos em
            cursos. Em cada um, conto o que construí e o desafio técnico.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <ProjectCard
              key={idx}
              project={project}
              onOpenImage={openLightbox}
            />
          ))}
        </div>

        <div className="text-center mt-8 reveal">
          <AnimatedBorderButton
            href="https://github.com/klayver-dev?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver todos os projetos
            <ArrowUpRight className="w-5 h-5" />
          </AnimatedBorderButton>
        </div>
      </div>

      {/* --- MODAL DA IMAGEM EM TELA CHEIA --- */}
      {lightbox.isOpen && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 md:p-12 animate-fade-in backdrop-blur-sm"

        >
          <button
            onClick={closeLightbox}
            aria-label="Fechar imagem"
            className="absolute top-4 right-4 md:top-8 md:right-8 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors z-50"
          >
            <X className="w-6 h-6" />
          </button>

          {lightbox.images.length > 1 && (
            <>
              <button
                onClick={prevLightboxImage}
                aria-label="Imagem anterior"
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors z-50"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextLightboxImage}
                aria-label="Próxima imagem"
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors z-50"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          {/* Aqui mantive object-contain para o modal, assim a versão ampliada não distorce na tela inteira do usuário */}
          <img
            src={lightbox.images[lightbox.index]}
            alt="Projeto em tela cheia"
            className="max-w-full max-h-full object-contain rounded-lg select-none"
          />

          {lightbox.images.length > 1 && (
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-50">
              {lightbox.images.map((_, i) => (
                <div
                  key={i}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === lightbox.index ? "w-6 bg-white" : "w-2 bg-white/50"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
};
