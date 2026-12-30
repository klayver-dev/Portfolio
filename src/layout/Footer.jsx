import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";

const socialLinks = [
  { icon: Github, href: "https://github.com/klayver-dev", label: "GitHub" },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/klayver-paula-martins/",
    label: "LinkedIn",
  },
  { icon: Mail, href: "mailto:klayver7paula@gmail.com", label: "E-mail" },
];

const footerLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "Sobre" },
  { href: "#projects", label: "Projetos" },
  { href: "#experience", label: "Experiência" },
  { href: "#certificates", label: "Certificados" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contato" },
];

export const Footer = () => {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="container mx-auto px-6 pt-10 pb-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          {/* Nome e redes sociais */}
          <div>
            <p className="font-serif italic text-2xl text-white">
              Klayver Martins
            </p>
            <p className="mt-1 text-sm text-zinc-400">
              Desenvolvedor Full Stack e Mobile · Vila Velha, ES
            </p>

            <div className="mt-5 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-zinc-300 transition-colors duration-300 hover:border-white/40 hover:text-white"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Menu */}
          <nav
            aria-label="Rodapé"
            className="grid grid-cols-2 gap-x-12 gap-y-1 sm:grid-cols-3 md:gap-x-14"
          >
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-1.5 text-sm text-zinc-400 transition-colors duration-300 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Direitos e voltar ao topo */}
        <div className="mt-8 flex items-center justify-between gap-4 border-t border-border pt-5">
          <p className="text-xs text-zinc-400">
            © {new Date().getFullYear()} Klayver Martins
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 py-1 text-xs font-medium text-zinc-300 transition-colors duration-300 hover:text-white"
          >
            Voltar ao topo <ArrowUp className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};
