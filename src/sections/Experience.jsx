import {
  experiences,
  formatDuration,
  formatPeriod,
} from "@/data/experiences";
import { ExpandableText } from "@/components/ExpandableText";

export const Experience = () => {
  return (
    <section id="experience" className="py-10 md:py-12 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase reveal">
            Experiência
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 reveal text-secondary-foreground">
            Atuação prática
            <span className="font-serif italic font-normal text-white">
              {" "}
              em ambiente profissional
            </span>
          </h2>

          <p className="text-muted-foreground reveal">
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
                className="relative grid md:grid-cols-2 gap-8 reveal"
              >
                {/* Timeline Dot */}
                <div
                  className={`absolute left-0 md:left-1/2 top-0 w-3 h-3 rounded-full -translate-x-1/2 ring-4 ring-background z-10 ${
                    exp.end ? "bg-zinc-500" : "bg-green-500"
                  }`}
                >
                  {!exp.end && (
                    <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-75" />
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
                    <img
                      src={exp.logo}
                      alt={exp.company}
                      className={`h-9 w-auto max-w-[160px] object-contain ${
                        idx % 2 === 0 ? "md:ml-auto" : ""
                      }`}
                    />
                    <h3 className="text-xl font-semibold mt-5">{exp.role}</h3>
                    <p className="text-sm text-zinc-300 mt-1">
                      {formatPeriod(exp)} · {formatDuration(exp)}
                    </p>
                    <p className="text-sm text-zinc-400 mt-1">{exp.location}</p>
                    {exp.description && (
                      <ExpandableText
                        text={exp.description}
                        details={exp.details}
                        limit={220}
                        className="mt-4"
                      />
                    )}

                    {/* Renderização das Tecnologias Atualizada */}
                    <div
                      className={`flex flex-wrap gap-2 mt-4 empty:hidden ${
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
                                ["Next.js", "Prisma", "GitHub", "ChatGPT", "Grok"].includes(tech.name) ? "invert" : ""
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
