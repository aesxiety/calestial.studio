import type { InvitationData } from "@/types/invitation";

type ClosingSectionProps = {
  data: InvitationData["closing"];
};

export function ClosingSection({ data }: ClosingSectionProps) {
  return (
    <section className="closing-section">
      <div className="closing-mark" aria-hidden="true">
        <span />
      </div>
      <p>{data.message}</p>
      {data.blessing ? <h2>{data.blessing}</h2> : null}
    </section>
  );
}
