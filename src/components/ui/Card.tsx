import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className = "" }: Props) {
  return (
    <div
      className={`rounded-2xl border border-black/5 bg-white p-4 sm:p-5 shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}
