import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

// Corta no fim de uma palavra para não quebrar o texto no meio
const truncate = (text, limit) =>
  text.slice(0, text.lastIndexOf(" ", limit)).replace(/[.,;:]$/, "");

// Mostra "… mais" quando o texto passa do limite ou quando há tópicos (details)
export const ExpandableText = ({
  text,
  details = [],
  limit = 160,
  className = "",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const boxRef = useRef(null);
  const previousHeight = useRef(null);

  const isLong = text.length > limit;
  const canExpand = isLong || details.length > 0;

  // Anima da altura antiga para a nova ao abrir e fechar
  useGSAP(
    () => {
      if (previousHeight.current === null) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from(boxRef.current, {
        height: previousHeight.current,
        duration: 0.4,
        ease: "power2.out",
        clearProps: "height",
      });
    },
    { dependencies: [isOpen] },
  );

  const toggle = () => {
    previousHeight.current = boxRef.current.offsetHeight;
    setIsOpen((prev) => !prev);
  };

  const toggleButton = canExpand && (
    <button
      type="button"
      onClick={toggle}
      aria-expanded={isOpen}
      className="font-semibold text-zinc-200 hover:text-white hover:underline underline-offset-4"
    >
      {isOpen ? "mostrar menos" : "mais"}
    </button>
  );

  return (
    <div
      ref={boxRef}
      className={`overflow-hidden text-sm leading-relaxed text-zinc-400 ${className}`}
    >
      <p>
        {isOpen || !isLong ? text : truncate(text, limit)}
        {canExpand && !isOpen && <>… {toggleButton}</>}
      </p>

      {isOpen && (
        <>
          {details.length > 0 && (
            <ul className="mt-3 space-y-2 list-disc pl-4 marker:text-zinc-600">
              {details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          )}
          <div className="mt-3">{toggleButton}</div>
        </>
      )}
    </div>
  );
};
