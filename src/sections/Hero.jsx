import { useState, useEffect, useMemo } from "react";
import { Button } from "@/components/Button";
import {
  ArrowRight,
  ChevronDown,
  Github,
  Linkedin,
  Download,
} from "lucide-react";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";

const skills = [
  "HTML",
  "CSS",
  "Tailwind CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Nest.js",
  "PHP",
  "MySQL",
  "SQL",
  "Git",
  "APIs REST",
];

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
      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary font-medium">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                Disponível para novos desafios
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
                <span className="text-primary glow-text font-serif italic font-normal text-white block mt-2">
                  Klayver Martins
                </span>
              </h1>

              {/* Linha Atuando Como */}
              <div className="text-xl md:text-2xl font-medium text-muted-foreground flex items-center flex-wrap gap-x-2 min-h-[40px] animate-fade-in animation-delay-200">
                <span>Áreas de Atuação:</span>
                <span className="text-primary font-semibold border-r-2 border-primary pr-1 animate-pulse">
                  {currentText}
                </span>
              </div>

              <p className="text-base md:text-lg text-muted-foreground max-w-xl animate-fade-in animation-delay-300 leading-relaxed">
                Graduando em Ciências da Computação. Desenvolvedor Full Stack
                com experiência no desenvolvimento de aplicações web, APIs REST
                e sistemas escaláveis utilizando Next.js, React, Node.js,
                NestJS, TypeScript, JavaScript, SQL e MySQL. Possuo
                conhecimentos em arquitetura de software, integração de APIs,
                bancos de dados e versionamento com Git.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 animate-fade-in animation-delay-300">
              <a href="#contact">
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
            <div className="flex items-center gap-4 animate-fade-in animation-delay-400">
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
          <div className="relative animate-fade-in animation-delay-300">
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

                {/* Floating Badge */}
                <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm font-medium">
                      Disponível para trabalhar
                    </span>
                  </div>
                </div>
                {/* Stats Badge */}
                <div className="absolute -top-4 -left-4 glass rounded-xl px-4 py-3 animate-float animation-delay-500">
                  <div className="text-2xl font-bold text-primary">2+</div>
                  <div className="text-xs text-zinc-200">
                    Anos de experiência
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mt-20 animate-fade-in animation-delay-600">
          <p className="text-sm text-muted-foreground mb-6 text-center">
            Tecnologias com experiência
          </p>
          <div className="relative overflow-hidden">
            <div
              className="absolute left-0 top-0 bottom-0 w-32
              bg-gradient-to-r from-background to-transparent z-10"
            />
            <div
              className="absolute right-0 top-0 bottom-0 w-32
              bg-gradient-to-l from-background to-transparent z-10"
            />
            <div className="flex animate-marquee">
              {[...skills, ...skills].map((skill, idx) => (
                <div key={idx} className="flex-shrink-0 px-8 py-4">
                  <span className="text-xl font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 
        animate-fade-in animation-delay-800"
      >
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
        >
          <span className="text-xs uppercase tracking-wider">Rolar</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </a>
      </div>
    </section>
  );
};
