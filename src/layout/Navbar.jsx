import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "Sobre" },
  { href: "#projects", label: "Projetos" },
  { href: "#experience", label: "Experiência" },
  { href: "#certificates", label: "Certificados" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contato" },
];

// Distância mínima de rolagem para o menu reagir (evita piscar com tremidas)
const SCROLL_THRESHOLD = 8;

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const headerRef = useRef(null);

  // Some ao rolar para baixo e reaparece ao rolar para cima
  useEffect(() => {
    let lastY = window.scrollY;

    const handleScroll = () => {
      const y = Math.max(window.scrollY, 0);

      if (y < 50) {
        setIsHidden(false);
      } else if (Math.abs(y - lastY) < SCROLL_THRESHOLD) {
        return;
      } else {
        setIsHidden(y > lastY);
      }

      lastY = y;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Destaca no menu a seção que está no meio da tela
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) setActiveHref(`#${current.target.id}`);
      },
      { rootMargin: "-45% 0px -55% 0px" },
    );
    navLinks.forEach(({ href }) => {
      const section = document.querySelector(href);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const isVisible = !isHidden || isMobileMenuOpen;

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      gsap.to(".nav-bar", {
        y: isVisible ? 0 : -90,
        opacity: isVisible ? 1 : 0,
        duration: reduceMotion ? 0 : isVisible ? 0.7 : 0.5,
        ease: isVisible ? "power3.out" : "power2.inOut",
        overwrite: true,
      });
    },
    { scope: headerRef, dependencies: [isVisible] },
  );

  return (
    <header
      ref={headerRef}
      // Navegação por teclado: o menu reaparece quando um link recebe foco
      onFocus={() => setIsHidden(false)}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-5 pointer-events-none"
    >
      {/* Desktop Nav */}
      <nav
        aria-label="Principal"
        className={`nav-bar nav-glass hidden md:flex w-fit mx-auto rounded-full px-5 lg:px-8 py-3 items-center lg:gap-3 ${
          isVisible ? "pointer-events-auto" : ""
        }`}
      >
        {navLinks.map((link) => (
          <a
            href={link.href}
            key={link.href}
            aria-current={activeHref === link.href ? "true" : undefined}
            className={`rounded-full px-3 lg:px-4 py-2 text-[15px] font-semibold transition-colors duration-200 hover:bg-white/15 hover:text-white focus-visible:bg-white/15 focus-visible:outline-none ${
              activeHref === link.href ? "text-white/45" : "text-white"
            }`}
          >
            {link.label}
          </a>
        ))}
      </nav>

      {/* Mobile Nav */}
      <div className="md:hidden flex flex-col items-end gap-3">
        <button
          type="button"
          aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isMobileMenuOpen}
          className={`nav-bar nav-glass rounded-full p-3 text-foreground ${
            isVisible ? "pointer-events-auto" : ""
          }`}
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
        >
          {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {isMobileMenuOpen && (
          <nav
            aria-label="Principal"
            className="animate-menu-in w-full bg-card border border-white/10 rounded-3xl p-3 flex flex-col pointer-events-auto shadow-2xl"
          >
            {navLinks.map((link) => (
              <a
                href={link.href}
                key={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-4 py-3 text-base font-medium text-zinc-200 hover:text-white hover:bg-surface rounded-2xl"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
};
