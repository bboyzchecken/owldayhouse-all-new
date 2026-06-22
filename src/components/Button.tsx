import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "on-dark" | "outline-white";

const variantClasses: Record<Variant, string> = {
  primary: "bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-active",
  secondary: "bg-transparent text-primary border border-primary hover:bg-accent-soft",
  "on-dark": "bg-white text-primary hover:bg-blue-50",
  "outline-white": "bg-transparent text-white border border-white hover:bg-white/10",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  const classes = `inline-flex items-center gap-2 rounded-button px-6 py-3.5 text-[15px] font-semibold transition-colors duration-200 ${variantClasses[variant]} ${className}`;

  if (href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
