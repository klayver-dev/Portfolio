export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/3 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-x-1/2" />
        <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-highlight/5 rounded-full blur-3xl translate-x-1/2" />
      </div>

      <div className="container mx-auto px-6 relative z-10 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          {/* Coluna Esquerda - Fixa (Sticky) */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-5">
            <div className="space-y-6">
              <div className="animate-fade-in">
                <span className="text-secondary-foreground text-sm font-bold tracking-widest uppercase flex items-center gap-4">
                  <span className="w-8 h-[2px] bg-primary rounded-full"></span>
                  Sobre mim
                </span>
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
                Transformando ideias
                <span className="block font-serif italic font-normal text-white mt-2">
                  {" "}
                  em software.
                </span>
              </h2>
            </div>

            {/* Citação em destaque */}
            <div className="glass rounded-3xl p-8 border border-primary/20 relative animate-fade-in animation-delay-300">
              <div className="absolute top-5.5 left-3 text-6xl text-primary/20 font-serif">
                "
              </div>
              <p className="text-lg font-medium italic text-foreground relative z-10 leading-relaxed">
                Desenvolver soluções modernas e bem estruturadas, aplicando boas
                práticas de engenharia de software para criar produtos
                confiáveis, escaláveis e de qualidade.
              </p>
            </div>
          </div>

          {/* Coluna Direita - Biografia */}
          <div className="lg:col-span-7 space-y-6 text-zinc-400 text-lg leading-relaxed animate-fade-in animation-delay-200 pt-4 lg:pt-0">
            <p className="text-foreground font-medium text-xl">
              Sou estudante de Ciências da Computação e desenvolvedor Full
              Stack, com experiência profissional no desenvolvimento e
              manutenção de sistemas web, sites e integrações.
            </p>

            <p>
              Durante minha trajetória, participei do desenvolvimento e
              manutenção de sistemas e plataformas web para um sindicato,
              atuando principalmente no backend com PHP e contribuindo para a
              implementação de melhorias, correções e novas funcionalidades.
            </p>

            <p>
              Atualmente, concentro meus estudos e projetos em tecnologias como
              React.js, Next.js, Node.js, NestJS, JavaScript e TypeScript,
              desenvolvendo aplicações web modernas e APIs REST.
            </p>

            <p>
              Busco evoluir continuamente como desenvolvedor, aprofundando meus
              conhecimentos em arquitetura de software, bancos de dados e boas
              práticas de desenvolvimento, sempre com foco na qualidade,
              desempenho e escalabilidade das soluções.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
