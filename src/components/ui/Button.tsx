import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary";

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  className?: string;
};

const styles: Record<Variant, string> = {
  primary:
    "rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800",
  secondary:
    "rounded-xl border border-black/10 bg-white px-4 py-2 text-sm font-medium hover:bg-slate-50",
};

export function Button({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
}: Props) {
  const cn = `${styles[variant]} ${className}`.trim();

  if (href) {
    return (
      <Link href={href} className={cn}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={cn}>
      {children}
    </button>
  );
}
