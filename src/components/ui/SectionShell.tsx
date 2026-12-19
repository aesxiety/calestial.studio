import type { ReactNode } from "react";

type SectionShellProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  surface?: "paper" | "jade" | "transparent";
};

export function SectionShell({
  children,
  className = "",
  id,
  surface = "paper",
}: SectionShellProps) {
  return (
    <section
      id={id}
      className={`section-shell section-${surface} ${className}`}
    >
      <div className="section-content">{children}</div>
    </section>
  );
}
