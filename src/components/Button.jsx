// Botão principal. Com "href" vira link, sem "href" é um botão comum.
// O tamanho é o mesmo do AnimatedBorderButton para os dois ficarem alinhados.
export const Button = ({ className = "", children, href, ...props }) => {
  const Tag = href ? "a" : "button";
  const defaultProps = href ? { href } : { type: "button" };

  return (
    <Tag
      {...defaultProps}
      {...props}
      className={`inline-flex h-13 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-primary bg-primary px-6 text-base font-medium text-primary-foreground transition-colors duration-300 hover:bg-primary/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background ${className}`}
    >
      {children}
    </Tag>
  );
};
