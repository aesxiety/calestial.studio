import type { InvitationData } from "@/types/invitation";

type FooterLinksProps = {
  data: InvitationData["footer"];
};

export function FooterLinks({ data }: FooterLinksProps) {
  if (!data) return null;

  return (
    <footer className="invitation-footer">
      {data.label ? <p>{data.label}</p> : null}
      <nav aria-label="Media sosial">
        {data.links.map((link) => (
          <a key={link.label} href={link.href} aria-label={link.label}>
            {link.label}
          </a>
        ))}
      </nav>
    </footer>
  );
}
