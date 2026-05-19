import { Code2, Lightbulb, Rocket, Users } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Código Eficiente",
    description:
      "Desenvolvendo código limpo, manutenível e escalável que se adapta ao crescimento.",
  },
  {
    icon: Rocket,
    title: "Soluções Funcionais",
    description: "Criando aplicações eficientes com foco em performance e experiência do usuário.",
  },
  {
    icon: Users,
    title: "Comunicação",
    description: "Atuação em contato direto com clientes para entender necessidades reais.",
  },
  {
    icon: Lightbulb,
    title: "Aprendizado Contínuo",
    description: "Buscando constantemente evolução técnica e domínio de novas tecnologias.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                Sobre
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Desenvolvendo soluções
              <span className="font-serif italic font-normal text-white"> modernas.</span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                Sou estudante de Ciência da Computação com foco em desenvolvimento web e experiência
                prática no desenvolvimento e manutenção de sites, sistemas e APIs. Tenho atuação
                principalmente no backend utilizando PHP, além de conhecimentos em JavaScript,
                TypeScript, React, Next.js, HTML, CSS, MySQL, SQL, Git, APIs REST e Tailwind CSS.
              </p>
              <p>
                Possuo também experiência no contato direto com clientes, realizando visitas
                presenciais para levantamento de demandas, entendimento de necessidades,
                acompanhamento de projetos e apresentação de soluções, desenvolvendo comunicação
                profissional, visão de negócio e resolução de problemas.
              </p>
              <p>
                Tenho perfil analítico, proativo, organizado e facilidade de aprendizado, buscando
                constantemente evolução técnica e novos desafios. Gosto de desenvolver soluções
                funcionais, interfaces modernas e aplicações eficientes, sempre focando em melhorar
                performance, experiência do usuário e qualidade do código.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "Meu objetivo é criar experiências web profissionais, modernas e alinhadas ao meu
                perfil como desenvolvedor full stack, transmitindo profissionalismo, organização,
                conhecimento técnico e vontade de crescimento."
              </p>
            </div>
          </div>

          {/* Right Column - Hilights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
