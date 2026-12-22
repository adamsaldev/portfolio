import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
  wide = false,
}: {
  children: ReactNode;
  className?: string;
  /** Wider measure for the home page's full-bleed sections. */
  wide?: boolean;
}) {
  return (
    <div
      className={`mx-auto w-full px-5 sm:px-8 ${wide ? "max-w-[84rem]" : "max-w-[60rem]"} ${className}`}
    >
      {children}
    </div>
  );
}
