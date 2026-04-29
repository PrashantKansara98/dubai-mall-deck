export default function CTAButton({
  children,
  href,
  onClick,
  variant = "primary",
}) {
  const base =
    "inline-block font-body text-sm tracking-widest uppercase px-8 py-4 transition-all duration-300 cursor-pointer";
  const styles = {
    primary: "bg-gold-500 text-charcoal-900 hover:bg-gold-400",
    outline:
      "border border-gold-500 text-gold-400 hover:bg-gold-500 hover:text-charcoal-900",
    ghost: "text-gold-400 underline underline-offset-4 hover:text-gold-300",
  };

  if (href) {
    return (
      <a href={href} className={`${base} ${styles[variant]}`}>
        {children}
      </a>
    );
  }
  return (
    <button onClick={onClick} className={`${base} ${styles[variant]}`}>
      {children}
    </button>
  );
}
