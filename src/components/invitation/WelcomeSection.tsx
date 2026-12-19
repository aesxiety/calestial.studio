import type { InvitationData } from "@/types/invitation";
import { SectionShell } from "@/components/ui/SectionShell";

type WelcomeSectionProps = {
  data: InvitationData["welcome"];
};

export function WelcomeSection({ data }: WelcomeSectionProps) {
  return (
    <SectionShell>
      <div className="welcome-copy">
        {data.blessing ? <p className="blessing">{data.blessing}</p> : null}
        {data.title ? <h2>{data.title}</h2> : null}
        <p>{data.message}</p>
      </div>
    </SectionShell>
  );
}
