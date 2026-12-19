type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  align?: "left" | "center";
  id?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  align = "center",
  id,
}: SectionHeadingProps) {
  return (
    <header
      className={`section-heading ${align === "left" ? "section-heading-left" : ""}`}
    >
      {eyebrow ? <p className="section-eyebrow">{eyebrow}</p> : null}
      <h2 id={id}>{title}</h2>
      <span className="ornament-line" aria-hidden="true" />
    </header>
  );
}
