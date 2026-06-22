import { Github, Linkedin, Heart } from "lucide-react";

const socialLinks = [
  { icon: Github, href: "https://github.com/klayver-dev", label: "GitHub" },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/klayver-paula-martins/",
    label: "LinkedIn",
  },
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
    <footer className="py-12 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col gap-6">
          {/* Bloco de Cima: Menu e Redes Sociais */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-7">
            {/* Links / Menu */}
            <nav className="flex flex-wrap justify-center gap-6">
              {footerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Bloco de Baixo: Nome e Copyright (Sozinho e Centralizado) */}
          <div className="flex flex-col items-center text-center">
            <a
              href="#"
              className="text-md font-bold tracking-tight hover:opacity-80 transition-opacity"
            >
              <span className="text-primary">Klayver</span> Martins
            </a>
            <p className="text-sm text-muted-foreground">
              © 2026 Desenvolvedor de Software.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
