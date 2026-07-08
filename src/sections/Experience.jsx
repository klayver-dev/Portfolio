const experiences = [
  {
    period: "2024 — 2025",
    role: "Desenvolvedor de Software",
    company: "WON",
    description:
      "Responsável pela manutenção e evolução de sites, sistemas web e APIs, atuando no desenvolvimento de funcionalidades, correção de problemas e implementação de melhorias. Participei do levantamento de requisitos e acompanhamento de demandas, contribuindo para a entrega de soluções alinhadas às necessidades dos clientes e do negócio.",
    technologies: [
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
        name: "PHP",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
      },
      {
        name: "MySQL",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
      },
      {
        name: "APIs REST",
        svg: "https://miro.medium.com/1*J3G3akaMpUOLegw0p0qthA.png",
      },
      {
        name: "Git",
        svg: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      },
    ],
    current: false,
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="py-32 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Experiência
          </span>

          <h2 className="text-xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Atuação prática
            <span className="font-serif italic font-normal text-white">
              {" "}
              em ambiente profissional
            </span>
          </h2>

          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            Minha trajetória na tecnologia, reunindo experiência profissional,
            projetos desenvolvidos e a busca contínua por evolução técnica e
            crescimento na área de software.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="timeline-glow absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-foreground/40 via-foreground/15 to-transparent md:-translate-x-1/2" />

          {/* Experience Items */}
          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <div
                key={idx}
                className="relative grid md:grid-cols-2 gap-8 animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 150}ms` }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-primary rounded-full -translate-x-1/2 ring-4 ring-background z-10">
                  {exp.current && (
                    <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />
                  )}
                </div>

                {/* Content */}
                <div
                  className={`pl-8 md:pl-0 ${
                    idx % 2 === 0
                      ? "md:pr-16 md:text-right"
                      : "md:col-start-2 md:pl-16"
                  }`}
                >
                  <div className="glass p-6 rounded-2xl border border-border hover:border-foreground/30 transition-all duration-500">
                    <span className="text-sm text-primary font-medium">
                      {exp.period}
                    </span>
                    <h3 className="text-xl font-semibold mt-2">{exp.role}</h3>
                    <p className="text-muted-foreground">{exp.company}</p>
                    <p className="text-sm text-muted-foreground mt-4">
                      {exp.description}
                    </p>

                    {/* Renderização das Tecnologias Atualizada */}
                    <div
                      className={`flex flex-wrap gap-2 mt-4 ${
                        idx % 2 === 0 ? "md:justify-end" : ""
                      }`}
                    >
                      {exp.technologies.map((tech, techIdx) => (
                        <div
                          key={techIdx}
                          className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border/50 hover:border-primary/50 transition-colors group"
                        >
                          {tech.svg && (
                            <img
                              src={tech.svg}
                              alt={tech.name}
                              className={`w-4 h-4 object-contain transition-transform duration-300 group-hover:scale-110 ${
                                tech.name === "GitHub" ? "invert" : ""
                              }`}
                              onError={(e) => {
                                e.currentTarget.style.display = "none";
                              }}
                            />
                          )}
                          <span className="text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground">
                            {tech.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
