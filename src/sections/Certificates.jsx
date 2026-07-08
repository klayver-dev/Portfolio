import { useState, useRef, useEffect } from "react";
import {
  Award,
  ExternalLink,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Download,
} from "lucide-react";

const certificates = [
  {
    title: "Comece aqui",
    issuer: "Formação Express",
    date: "2025",
    link: "",
    image: "/certificados/cod3r/1.jpg",
    technologies: [
      {
        name: "",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
      },
    ],
  },
  {
    title: "Estudos & IA",
    issuer: "Formação Express",
    date: "2025",
    link: "",
    image: "/certificados/cod3r/2.jpg",
    technologies: [
      {
        name: "IA",
        svg: "https://png.pngtree.com/png-clipart/20250601/original/pngtree-ai-cloud-computing-icon-png-image_21105494.png",
      },
    ],
  },
  {
    title: "HTML 5",
    issuer: "Formação Express",
    date: "2025",
    link: "https://escola.formacao.dev/certificado/123e83eb-ba45-41a5-b812-44e8fc64fa2e",
    image: "/certificados/cod3r/3.jpg",
    technologies: [
      {
        name: "HTML5",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      },
      { name: "Web Semântica", svg: "" },
    ],
  },
  {
    title: "CSS",
    issuer: "Formação Express",
    date: "2026",
    link: "",
    image: "/certificados/cod3r/4.jpg",
    technologies: [
      {
        name: "CSS",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      },
      { name: "Flexbox", svg: "" },
      { name: "Grid Layout", svg: "" },
    ],
  },
  {
    title: "JavaScript",
    issuer: "Formação Express",
    date: "2026",
    link: "",
    image: "/certificados/cod3r/5.jpg",
    technologies: [
      {
        name: "JS",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      },
      { name: "JavascriptES6+", svg: "" },
    ],
  },
  {
    title: "Estrutura de Controle",
    issuer: "Formação Express",
    date: "2026",
    link: "",
    image: "/certificados/cod3r/6.jpg",
    technologies: [
      {
        name: "",
        svg: "https://api.iconify.design/lucide:split.svg?color=%2322c55e",
      },
    ],
  },
  {
    title: "Recursos Essenciais",
    issuer: "Formação Express",
    date: "2026",
    link: "",
    image: "/certificados/cod3r/7.jpg",
    technologies: [
      {
        name: "",
        svg: "https://api.iconify.design/lucide:settings.svg?color=cyan",
      },
    ],
  },
  {
    title: "Projeto - HTML, CSS e JS",
    issuer: "Formação Express",
    date: "2026",
    link: "https://escola.formacao.dev/certificado/5ceffd03-5c81-4f51-8ccc-dab62e39d5e2",
    image: "/certificados/cod3r/8.jpg",
    technologies: [
      {
        name: "HTML5",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      },
      {
        name: "CSS",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      },
      {
        name: "JS",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      },
    ],
  },
  {
    title: "TypeScript",
    issuer: "Formação Express",
    date: "2026",
    link: "",
    image: "/certificados/cod3r/9.jpg",
    technologies: [
      {
        name: "TS",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      },
    ],
  },
  {
    title: "Git e Github",
    issuer: "Formação Express",
    date: "2026",
    link: "",
    image: "/certificados/cod3r/10.jpg",
    technologies: [
      {
        name: "Git",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      },
      {
        name: "Github",
        svg: "https://api.iconify.design/mdi:github.svg?color=white",
      },
    ],
  },
  {
    title: "Terminal",
    issuer: "Formação Express",
    date: "2026",
    link: "",
    image: "/certificados/cod3r/11.jpg",
    technologies: [
      {
        name: "",
        svg: "https://api.iconify.design/lucide:terminal.svg?color=%2322c55e",
      },
    ],
  },
  {
    title: "Node.js",
    issuer: "Formação Express",
    date: "2026",
    link: "",
    image: "/certificados/cod3r/12.jpg",
    technologies: [
      {
        name: "Node",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      },
    ],
  },
  {
    title: "Projeto sorteio",
    issuer: "Formação Express",
    date: "2026",
    link: "",
    image: "/certificados/cod3r/13.jpg",
    technologies: [
      {
        name: "Sorteio",
        svg: "https://api.iconify.design/lucide:gift.svg?color=%2322c55e",
      },
    ],
  },
  {
    title: "Front-end Moderno",
    issuer: "Formação Express",
    date: "2026",
    link: "",
    image: "/certificados/cod3r/14.jpg",
    technologies: [
      {
        name: "",
        svg: "https://api.iconify.design/lucide:monitor-smartphone.svg?color=%2322c55e",
      },
    ],
  },
  {
    title: "React & Next",
    issuer: "Formação Express",
    date: "2026",
    link: "",
    image: "/certificados/cod3r/15.jpg",
    technologies: [
      {
        name: "React",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },
      {
        name: "Next",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
      },
    ],
  },
  {
    title: "Projeto Kino",
    issuer: "Formação Express",
    date: "2026",
    link: "",
    image: "/certificados/cod3r/16.jpg",
    technologies: [
      {
        name: "",
        svg: "https://api.iconify.design/mdi:movie-roll.svg?color=white",
      },
    ],
  },
  {
    title: "Banco de Dados Relacional",
    issuer: "Formação Express",
    date: "2026",
    link: "",
    image: "/certificados/cod3r/17.jpg",
    technologies: [
      {
        name: "MySQL",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
      },
      {
        name: "PostgreSQL",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
      },
    ],
  },

  /* {
    title: "Prisma ORM",
    issuer: "Formação Express",
    date: "2026",
    link: "",
    image: "/certificados/cod3r/17.jpg",
    technologies: [
      {
        name: "Prisma",
        svg: "https://api.iconify.design/simple-icons:prisma.svg?color=white",
      },
    ],
  },
  {
    title: "Banco de Dados NoSQL",
    issuer: "Formação Express",
    date: "2026",
    link: "",
    image: "/certificados/cod3r/17.jpg",
    technologies: [
      {
        name: "MongoDB",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      },
    ],
  },
  {
    title: "API REST com Express",
    issuer: "Formação Express",
    date: "2026",
    link: "",
    image: "/certificados/cod3r/17.jpg",
    technologies: [
      {
        name: "Express",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
      },
    ],
  },
  {
    title: "API REST com Nest.js",
    issuer: "Formação Express",
    date: "2026",
    link: "",
    image: "/certificados/cod3r/17.jpg",
    technologies: [
      {
        name: "Nest.js",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg",
      },
    ],
  },
  {
    title: "API de IA",
    issuer: "Formação Express",
    date: "2026",
    link: "",
    image: "/certificados/cod3r/17.jpg",
    technologies: [
      {
        name: "IA",
        svg: "https://png.pngtree.com/png-clipart/20250601/original/pngtree-ai-cloud-computing-icon-png-image_21105494.png",
      },
    ],
  },
  {
    title: "Projeto - CRUD Completo",
    issuer: "Formação Express",
    date: "2026",
    link: "",
    image: "/certificados/cod3r/17.jpg",
    technologies: [
      {
        name: "CRUD",
        svg: "https://api.iconify.design/mdi:database-edit.svg?color=white",
      },
    ],
  },
  {
    title: "Projeto - E-commerce",
    issuer: "Formação Express",
    date: "2026",
    link: "",
    image: "/certificados/cod3r/17.jpg",
    technologies: [
      {
        name: "E-commerce",
        svg: "https://api.iconify.design/mdi:cart.svg?color=orange",
      },
    ],
  },
  {
    title: "Deploy em Produção",
    issuer: "Formação Express",
    date: "2026",
    link: "",
    image: "/certificados/cod3r/17.jpg",
    technologies: [
      {
        name: "Deploy",
        svg: "https://api.iconify.design/mdi:rocket-launch.svg?color=%23a855f7",
      },
    ],
  },*/

  // --- Nova seção da Rocketseat adicionada ---
  {
    title: "Next.js App Router e Testes - React",
    issuer: "Rocketseat",
    date: "2026",
    link: "https://app.rocketseat.com.br/certificates/seu-id",
    image: "/certificados/rocketseat/1.jpg", // Caminho para você alterar depois
    technologies: [
      {
        name: "React",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },
      {
        name: "Next",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
      },
      {
        name: "Cypress",
        svg: "https://api.iconify.design/simple-icons:cypress.svg?color=white",
      },
    ],
  },
];

// Agrupa os certificados pela plataforma
const groupCertificatesByIssuer = () => {
  return certificates.reduce((acc, cert) => {
    if (!acc[cert.issuer]) acc[cert.issuer] = [];
    acc[cert.issuer].push(cert);
    return acc;
  }, {});
};

export const Certificates = () => {
  const groupedCertificates = groupCertificatesByIssuer();

  // Controla qual Dropdown (sanfona) está aberto
  const [openGroup, setOpenGroup] = useState(
    Object.keys(groupedCertificates)[0],
  );

  const toggleGroup = (issuer) => {
    setOpenGroup((prev) => (prev === issuer ? null : issuer));
  };

  // Estado para o Modal da Imagem (Lightbox)
  const [lightboxImage, setLightboxImage] = useState(null);

  // Referências dinâmicas para os carrosséis
  const carouselRefs = useRef({});

  const scrollCarousel = (issuer, direction) => {
    const carousel = carouselRefs.current[issuer];
    if (carousel) {
      const scrollAmount = carousel.clientWidth * 0.8;
      carousel.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  // Trava o scroll da página quando a foto estiver aberta em tela cheia
  useEffect(() => {
    if (lightboxImage) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [lightboxImage]);

  // Função para renderizar a logo JUNTO com o nome
  const renderIssuerLogo = (issuerName) => {
    if (issuerName === "Formação Express") {
      return (
        <div className="flex items-center gap-2 sm:gap-3">
          <img
            src="/cod3er.png"
            alt="Cod3r Logo"
            className="w-16 sm:w-24 h-auto object-contain"
          />
          <h3 className="text-base sm:text-xl font-bold text-foreground tracking-tight transition-colors duration-300">
            {issuerName}
          </h3>
        </div>
      );
    }
    return (
      <h3 className="text-base sm:text-xl font-bold text-foreground tracking-tight transition-colors duration-300">
        {issuerName}
      </h3>
    );
  };

  return (
    <section id="certificates" className="py-24 relative overflow-hidden">
      {/* Brilhos de Fundo */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-x-1/2" />
      <div className="absolute bottom-1/3 right-0 w-80 h-80 bg-highlight/5 rounded-full blur-3xl translate-x-1/2" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-7xl">
        {/* Cabeçalho da Seção */}
        <div className="text-center mx-auto max-w-3xl mb-12 sm:mb-16">
          <span className="text-secondary-foreground text-xs sm:text-sm font-medium tracking-wider uppercase animate-fade-in">
            Qualificações
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-4 sm:mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Meus{" "}
            <span className="font-serif italic font-normal text-white">
              certificados.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-muted-foreground animate-fade-in animation-delay-200 px-4">
            Especializações e certificações organizadas pelas plataformas onde
            consolidei meus estudos.
          </p>
        </div>

        {/* Dropdowns com Carrossel embutido */}
        <div className="max-w-6xl mx-auto space-y-4">
          {Object.entries(groupedCertificates).map(([issuer, certs], idx) => {
            const isOpen = openGroup === issuer;

            return (
              <div
                key={issuer}
                className="glass rounded-xl border border-border overflow-hidden animate-fade-in transition-all duration-300 hover:border-primary/30"
                style={{ animationDelay: `${(idx + 1) * 150}ms` }}
              >
                {/* Cabeçalho do Dropdown */}
                <button
                  onClick={() => toggleGroup(issuer)}
                  className="w-full flex items-center justify-between p-4 sm:p-6 text-left focus:outline-none bg-surface/30 hover:bg-surface/50 transition-colors"
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    {renderIssuerLogo(issuer)}
                    <div className="hidden sm:block w-[1px] h-6 bg-border/50"></div>
                    <p className="text-[10px] sm:text-sm text-muted-foreground font-medium whitespace-nowrap">
                      {certs.length}{" "}
                      <span className="hidden sm:inline">
                        {certs.length === 1 ? "certificado" : "certificados"}
                      </span>
                    </p>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 sm:w-6 sm:h-6 shrink-0 text-muted-foreground transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Conteúdo Expandido (Carrossel) */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="p-4 sm:p-6 pt-2 border-t border-border/50 bg-background/30">
                      {/* Controles de Navegação (aparecem só se tiver + de 1 certificado) */}
                      {certs.length > 1 && (
                        <div className="flex justify-end gap-2 mb-4">
                          <button
                            onClick={() => scrollCarousel(issuer, "left")}
                            className="p-2 sm:p-2.5 rounded-full bg-surface hover:bg-primary hover:text-primary-foreground border border-border/50 transition-all duration-300 shadow-sm"
                            aria-label="Rolar para esquerda"
                          >
                            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                          </button>
                          <button
                            onClick={() => scrollCarousel(issuer, "right")}
                            className="p-2 sm:p-2.5 rounded-full bg-surface hover:bg-primary hover:text-primary-foreground border border-border/50 transition-all duration-300 shadow-sm"
                            aria-label="Rolar para direita"
                          >
                            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                          </button>
                        </div>
                      )}

                      {/* Container do Carrossel */}
                      <div
                        ref={(el) => (carouselRefs.current[issuer] = el)}
                        className="flex overflow-x-auto snap-x snap-mandatory gap-4 sm:gap-6 pb-4 scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                      >
                        {certs.map((cert, certIdx) => (
                          <div
                            key={certIdx}
                            className="snap-start shrink-0 w-[280px] sm:w-[320px] lg:w-[350px] group glass rounded-2xl border border-border/60 hover:border-primary/40 transition-all duration-500 flex flex-col h-auto overflow-hidden hover:-translate-y-1 shadow-sm hover:shadow-md"
                          >
                            {/* Imagem do Certificado */}
                            <div
                              className="relative aspect-video overflow-hidden border-b border-border/50 bg-black/20 flex items-center justify-center cursor-pointer group/image"
                              onClick={() => setLightboxImage(cert.image)}
                            >
                              {cert.image ? (
                                <img
                                  src={cert.image}
                                  alt={cert.title}
                                  className="w-full h-full object-cover sm:object-contain p-0 sm:p-2 transition-transform duration-700 group-hover/image:scale-105"
                                />
                              ) : (
                                <Award className="w-10 h-10 text-muted-foreground/30" />
                              )}
                              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-80 transition-opacity duration-300 group-hover/image:opacity-90" />

                              {/* Ícone de Expandir no Hover */}
                              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/image:opacity-100 transition-opacity duration-300">
                                <div className="p-3 rounded-full bg-black/50 backdrop-blur-sm text-white">
                                  <Maximize2 className="w-5 h-5 sm:w-6 sm:h-6" />
                                </div>
                              </div>
                            </div>

                            {/* Informações */}
                            <div className="p-4 sm:p-5 flex flex-col flex-grow">
                              <div className="flex-grow">
                                <h3 className="text-base font-bold leading-tight mb-3 group-hover:text-primary transition-colors line-clamp-2">
                                  {cert.title}
                                </h3>

                                {/* Badges de Tecnologia */}
                                {cert.technologies && (
                                  <div className="flex flex-wrap gap-2 mb-4">
                                    {cert.technologies.map((tech, tIdx) => (
                                      <div
                                        key={tIdx}
                                        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-surface/50 border border-border/50 transition-colors hover:border-primary/50 hover:bg-surface group/tech"
                                      >
                                        {tech.svg && (
                                          <img
                                            src={tech.svg}
                                            alt={tech.name}
                                            className={`w-3.5 h-3.5 object-contain transition-transform duration-300 group-hover/tech:scale-110 ${
                                              tech.name === "GitHub"
                                                ? "invert"
                                                : ""
                                            }`}
                                            onError={(e) => {
                                              e.currentTarget.style.display =
                                                "none";
                                            }}
                                          />
                                        )}
                                        <span className="text-[10px] font-semibold text-muted-foreground transition-colors group-hover/tech:text-foreground">
                                          {tech.name}
                                        </span>
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </div>

                              <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/30">
                                <div className="flex items-center gap-2 text-xs text-muted-foreground font-semibold">
                                  <Calendar className="w-3.5 h-3.5" />
                                  {cert.date}
                                </div>
                                <div className="flex gap-4">
                                  {cert.image && (
                                    <a
                                      href={cert.image}
                                      download={`Certificado-${cert.title}.${cert.image.split(".").pop()}`}
                                      className="flex items-center gap-1 text-xs font-bold text-muted-foreground hover:text-primary transition-colors group/download"
                                      title="Baixar Certificado"
                                    >
                                      <Download className="w-3.5 h-3.5 group-hover/download:translate-y-0.5 transition-transform" />
                                    </a>
                                  )}
                                  <a
                                    href={cert.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-1 text-xs font-bold text-muted-foreground hover:text-primary transition-colors group/link"
                                  >
                                    Ver Oficial
                                    <ExternalLink className="w-3 h-3 group-hover/link:-translate-y-0.5 transition-transform" />
                                  </a>
                                </div>
                              </div>
                            </div>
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

      {/* MODAL LIGHTBOX (Abre a foto em tela cheia) */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 sm:p-8 animate-fade-in backdrop-blur-sm"
          onClick={() => setLightboxImage(null)}
        >
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-4 right-4 sm:top-8 sm:right-8 p-2 sm:p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors z-50"
          >
            <X className="w-6 h-6" />
          </button>

          <img
            src={lightboxImage}
            alt="Certificado Ampliado"
            className="max-w-full max-h-full object-contain rounded-lg shadow-2xl select-none"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};
