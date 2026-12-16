import { useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";

gsap.registerPlugin(useGSAP);

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Rolagem suave + animação de entrada dos elementos com a classe "reveal"
export const usePageMotion = (scope) => {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({ lerp: 0.1, anchors: true });
    const update = (time) => lenis.raf(time * 1000);

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
    };
  }, []);

  useGSAP(
    (_, contextSafe) => {
      if (prefersReducedMotion()) return;

      const items = gsap.utils.toArray(".reveal");
      gsap.set(items, { opacity: 0, y: 24 });

      const reveal = contextSafe((targets) => {
        gsap.to(targets, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.08,
          clearProps: "opacity,transform",
        });
      });

      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .map((entry) => entry.target);
          if (!visible.length) return;

          visible.forEach((el) => observer.unobserve(el));
          reveal(visible);
        },
        { rootMargin: "0px 0px -8% 0px" },
      );
      items.forEach((el) => observer.observe(el));

      return () => observer.disconnect();
    },
    { scope },
  );
};
