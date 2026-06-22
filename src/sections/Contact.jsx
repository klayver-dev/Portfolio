import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  ArrowUpRight,
} from "lucide-react";

export const Contact = () => {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Contato
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Vamos transformar
            <span className="font-serif italic font-normal text-white">
              {" "}
              ideias em soluções.
            </span>
          </h2>

          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            Aberto a novas oportunidades, projetos e conexões profissionais. Se
            deseja conversar sobre desenvolvimento de software, tecnologia ou
            possíveis colaborações, entre em contato.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Coluna 1: Info e Status */}
          <div className="space-y-6 animate-fade-in animation-delay-300">
            <div className="glass rounded-3xl p-8 border border-border h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <span className="font-medium">Aberto a oportunidades</span>
                </div>
                <p className="text-muted-foreground text-sm mb-8">
                  Busco oportunidades para atuar no desenvolvimento de sistemas
                  e APIs, contribuindo na construção de aplicações modernas e
                  escaláveis. Tenho experiência prática com projetos reais e
                  foco em arquitetura bem estruturada, performance e boas
                  práticas de desenvolvimento.
                </p>
              </div>

              {/* Dados diretos */}
              <div className="space-y-4 pt-6 border-t border-border/50">
                <div className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span>Vila Velha, ES • Brasil</span>
                </div>
                <a
                  href="https://wa.me/5527992362709"
                  className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Phone className="w-5 h-5 text-primary" />
                  <span>+55 (27) 99236-2709</span>
                </a>
              </div>
            </div>
          </div>

          {/* Coluna 2: Botões de Contato (Links Diretos) */}
          <div className="space-y-4 animate-fade-in animation-delay-400">
            {/* Botão de E-mail via mailto */}
            <a
              href="mailto:klayver7paula@gmail.com"
              className="group glass flex items-center justify-between p-6 rounded-2xl border border-border hover:border-primary/50 transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    E-mail
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    klayver7paula@gmail.com
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
            </a>

            {/* Botão do LinkedIn */}
            <a
              href="https://www.linkedin.com/in/klayver-paula-martins/"
              target="_blank"
              rel="noopener noreferrer"
              className="group glass flex items-center justify-between p-6 rounded-2xl border border-border hover:border-[#0A66C2]/50 transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-surface flex items-center justify-center group-hover:bg-[#0A66C2]/10 transition-colors">
                  <Linkedin className="w-6 h-6 text-muted-foreground group-hover:text-[#0A66C2] transition-colors" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground group-hover:text-[#0A66C2] transition-colors">
                    LinkedIn
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Conecte-se comigo
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-[#0A66C2] group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
            </a>

            {/* Botão do GitHub */}
            <a
              href="https://github.com/klayver-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="group glass flex items-center justify-between p-6 rounded-2xl border border-border hover:border-white/50 transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-surface flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <Github className="w-6 h-6 text-muted-foreground group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground group-hover:text-white transition-colors">
                    GitHub
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Veja meus repositórios
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-white group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
