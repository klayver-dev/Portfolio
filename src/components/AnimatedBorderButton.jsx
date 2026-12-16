export const AnimatedBorderButton = ({
  children,
  className = "",
  href,
  download,
  ...props
}) => {
  const Tag = href ? "a" : "button";
  const defaultProps = href ? { href, download } : { type: "button" };

  return (
    <Tag
      {...defaultProps}
      {...props} // Repassa o onClick, onMouseEnter ou qualquer outra prop nativa automaticamente
      className={`relative inline-flex h-13 items-center justify-center whitespace-nowrap rounded-full border border-border bg-transparent px-6 text-base font-medium text-foreground transition-colors duration-300 hover:border-primary/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50 disabled:cursor-not-allowed group overflow-visible animated-border ${className}`}
    >
      {/* Animated SVG Border */}
      <svg
        className="absolute left-0 top-0 w-full h-full pointer-events-none download-cv-border"
        viewBox="0 0 200 60"
        preserveAspectRatio="none"
        style={{ overflow: "visible" }}
      >
        <path
          d="M 30,1 A 29,29 0 0 0 1,30 L 1,30 A 29,29 0 0 0 30,59 L 170,59 A 29,29 0 0 0 199,30 L 199,30 A 29,29 0 0 0 170,1 Z"
          fill="none"
          stroke="var(--color-primary)"
          strokeWidth="2"
          strokeDasharray="400 550"
          strokeDashoffset="400"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animated-border-path"
        />
      </svg>
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </Tag>
  );
};
