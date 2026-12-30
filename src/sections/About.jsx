import { totalYears } from "@/data/experiences";

const highlights = [
  {
    value: `${totalYears}+ anos`,
    label: "criando sistemas web que rodam no dia a dia de empresas reais",
  },
  {
    value: "+32 mil",
    label: "cadastros de profissionais reunidos em um só sistema, com menos trabalho manual",
  },
  {
    value: "Computação",
    label: "Teoria na base, código na prática. Graduação em andamento na Estácio",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-10 md:py-12 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/3 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-x-1/2" />
        <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-highlight/5 rounded-full blur-3xl translate-x-1/2" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="space-y-5">
            <span className="text-secondary-foreground text-sm font-bold tracking-widest uppercase flex items-center gap-4 reveal">
              <span className="w-8 h-[2px] bg-primary rounded-full"></span>
              Sobre mim
            </span>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight reveal text-secondary-foreground">
              Transformando ideias
              <span className="block font-serif italic font-normal text-white mt-1">
                em software.
              </span>
            </h2>
          </div>

          <p className="text-lg text-zinc-300 leading-relaxed reveal">
            Sou desenvolvedor Full Stack e Mobile. Hoje faço parte do time da
            Lippaus, onde desenvolvo aplicações web e mobile com React, React Native, Next.js
            e TypeScript. Antes, passei 2 anos na WON criando sistemas e
            portais para sindicatos e conselhos profissionais do Espírito Santo.
          </p>
        </div>

        <dl className="grid sm:grid-cols-3 gap-4 mt-10">
          {highlights.map((item) => (
            <div
              key={item.value}
              className="glass rounded-2xl p-6 flex flex-col-reverse justify-end gap-1 reveal"
            >
              <dt className="text-sm text-zinc-400">{item.label}</dt>
              <dd className="text-2xl font-bold text-primary">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
