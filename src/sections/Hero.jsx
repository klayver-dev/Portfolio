import { useState, useEffect, useMemo } from "react";
import { Button } from "@/components/Button";
import {
  ArrowRight,
  Github,
  Linkedin,
  Download,
} from "lucide-react";
import { totalYears } from "@/data/experiences";
import { TechMarquee } from "@/components/TechMarquee";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";

const roles = ["Full Stack", "Front-End", "Back-End"];

export const Hero = () => {
  const [currentRoleIdx, setCurrentRoleIdx] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Memoriza os pontos para não recalcularem e pularem a cada letra digitada
  const staticDots = useMemo(() => {
    return [...Array(35)].map(() => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      // Animação bem mais lenta (entre 25s e 45s) para ficar bem suave
      duration: `${25 + Math.random() * 20}s`,
      delay: `${Math.random() * -10}s`, // Delay negativo para já começarem espalhados
    }));
  }, []);

  // Efeito de Máquina de Escrever (Typewriter)
  useEffect(() => {
    let timer;
    const fullWord = roles[currentRoleIdx];

    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText(fullWord.substring(0, currentText.length - 1));
      }, 40);
    } else {
      timer = setTimeout(() => {
        setCurrentText(fullWord.substring(0, currentText.length + 1));
      }, 80);
    }

    if (!isDeleting && currentText === fullWord) {
      timer = setTimeout(() => setIsDeleting(true), 1600);
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setCurrentRoleIdx((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIdx]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Bg */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg.jpg"
          alt="Hero background"
          className="w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/95 to-background" />
      </div>

      {/* Drift Dots Estabilizados e Suaves */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {staticDots.map((dot, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full opacity-40 bg-zinc-500"
            style={{
              left: dot.left,
              top: dot.top,
              animation: `slow-drift ${dot.duration} ease-in-out infinite`,
              animationDelay: dot.delay,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 pt-32 pb-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            <div className="reveal">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary font-medium">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                Disponível para novos desafios
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight reveal text-secondary-foreground">
                <span className="text-primary glow-text font-serif italic font-normal text-white block mt-2">
                  Klayver Martins
                </span>
              </h1>

              {/* Linha Atuando Como */}
              <div className="text-xl md:text-2xl font-medium text-muted-foreground flex items-center flex-wrap gap-x-2 min-h-[40px] reveal">
                <span>Áreas de Atuação:</span>
                <span className="text-primary font-semibold border-r-2 border-primary pr-1 animate-pulse">
                  {currentText}
                </span>
              </div>

              <p className="text-base md:text-lg text-zinc-400 max-w-lg reveal leading-relaxed">
                Graduando em Ciências da Computação. Desenvolvo aplicações web e
                APIs com PHP, React, Next.js e Node.js.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 reveal">
              <a
                href="https://wa.me/5527992362709"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg" className="flex items-center gap-2">
                  Contato <ArrowRight className="w-5 h-5" />
                </Button>
              </a>
              <AnimatedBorderButton href="/curriculo-klayver.pdf" download>
                <Download className="w-5 h-5" />
                Download CV
              </AnimatedBorderButton>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 reveal">
              <span className="text-sm text-muted-foreground">Me siga: </span>
              {[
                { icon: Github, href: "https://github.com/klayver-dev" },
                {
                  icon: Linkedin,
                  href: "https://www.linkedin.com/in/klayver-paula-martins/",
                },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column - Profile Image (Tamanho reduzido para max-w-sm) */}
          <div className="relative reveal">
            <div className="relative max-w-sm mx-auto">
              <div
                className="absolute inset-0 
                rounded-3xl bg-gradient-to-br 
                from-foreground/10 via-transparent 
                to-foreground/5 blur-2xl animate-pulse"
              />
              <div className="relative glass rounded-3xl p-2 glow-border">
                <img
                  src="/foto.jpeg"
                  alt="Klayver Martins"
                  className="w-full aspect-[4/5] object-cover rounded-2xl"
                />

                {/* Rodapé do card: experiência e disponibilidade */}
                <div className="grid grid-cols-2 divide-x divide-border px-2 pt-5 pb-4">
                  <div className="flex items-center justify-center gap-3 pr-2">
                    <span className="text-3xl font-bold tracking-tight text-primary">
                      {totalYears}+
                    </span>
                    <span className="text-xs leading-snug text-zinc-400">
                      anos de
                      <br />
                      experiência
                    </span>
                  </div>
                  <div className="flex items-center justify-center gap-3 pl-2">
                    <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-green-500 ring-4 ring-green-500/20" />
                    <span className="text-xs leading-snug text-zinc-400">
                      <span className="block text-sm font-semibold text-primary">
                        Disponível
                      </span>
                      para trabalhar
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Faixa de tecnologias */}
        <div className="mt-16 reveal">
          <TechMarquee />
        </div>
      </div>
    </section>
  );
};
