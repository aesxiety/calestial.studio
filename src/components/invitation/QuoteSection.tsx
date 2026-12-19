import type { InvitationData } from "@/types/invitation";
import { SectionShell } from "@/components/ui/SectionShell";

type QuoteSectionProps = {
  data: InvitationData["quote"];
};

export function QuoteSection({ data }: QuoteSectionProps) {
  if (!data) return null;

  return (
    <SectionShell surface="jade" className="quote-section">
      <blockquote>
        <span className="quote-mark" aria-hidden="true">“</span>
        <p>{data.text}</p>
        {data.attribution ? <cite>{data.attribution}</cite> : null}
      </blockquote>
    </SectionShell>
  );
}
