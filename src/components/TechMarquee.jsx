import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const icon = (path) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${path}-original.svg`;

const technologies = [
  { name: "HTML5", svg: icon("html5/html5") },
  { name: "CSS3", svg: icon("css3/css3") },
  { name: "Tailwind CSS", svg: icon("tailwindcss/tailwindcss") },
  { name: "JavaScript", svg: icon("javascript/javascript") },
  { name: "TypeScript", svg: icon("typescript/typescript") },
  { name: "React", svg: icon("react/react") },
  { name: "React Native", svg: icon("reactnative/reactnative") },
  { name: "Next.js", svg: icon("nextjs/nextjs"), invert: true },
  { name: "Node.js", svg: icon("nodejs/nodejs") },
  { name: "NestJS", svg: icon("nestjs/nestjs") },
  { name: "PostgreSQL", svg: icon("postgresql/postgresql") },
  { name: "Git", svg: icon("git/git") },
];

const TechList = ({ hidden }) => (
  <ul className="flex shrink-0" aria-hidden={hidden}>
    {technologies.map((tech) => (
      <li key={tech.name} className="px-2">
        <div className="flex items-center gap-3 rounded-full border border-white/10 bg-surface px-5 py-3 transition-colors duration-300 hover:border-white/30">
          <img
            src={tech.svg}
            alt=""
            className={`w-5 h-5 object-contain ${tech.invert ? "invert" : ""}`}
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
          <span className="text-sm font-medium text-zinc-300 whitespace-nowrap">
            {tech.name}
          </span>
        </div>
      </li>
    ))}
  </ul>
);

export const TechMarquee = () => {
  const trackRef = useRef(null);
  const tweenRef = useRef(null);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // A lista é duplicada: ao andar metade da faixa, o laço recomeça sem salto
    tweenRef.current = gsap.to(trackRef.current, {
      xPercent: -50,
      duration: 45,
      ease: "none",
      repeat: -1,
    });
  });

  // Desacelera suavemente ao passar o mouse
  const setSpeed = (timeScale) => {
    if (tweenRef.current) {
      gsap.to(tweenRef.current, { timeScale, duration: 0.6, overwrite: true });
    }
  };

  return (
    <div
      className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
      onMouseEnter={() => setSpeed(0.2)}
      onMouseLeave={() => setSpeed(1)}
    >
      <div ref={trackRef} className="flex w-max">
        <TechList />
        <TechList hidden />
      </div>
    </div>
  );
};
