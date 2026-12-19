import type { InvitationData } from "@/types/invitation";

type InvitationHeroProps = {
  invitation: InvitationData;
};

export function InvitationHero({ invitation }: InvitationHeroProps) {
  const eventDate = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(`${invitation.event.date}T12:00:00`));

  return (
    <section className="hero-section" aria-labelledby="hero-name">
      <div className="mandala-container" aria-hidden="true">
        <div className="mandala-layer mandala-layer-1">
          <img src="/images/image_b7f41b3d.png" alt="" />
        </div>
        <div className="mandala-layer mandala-layer-2">
          <img src="/images/image_25a3ea01.png" alt="" />
        </div>
        <div className="mandala-layer mandala-layer-3">
          <img src="/images/image_aba2447.png" alt="" />
        </div>
        <div className="mandala-layer mandala-layer-4">
          <img src="/images/image_72681bd8.png" alt="" />
        </div>
        <div className="mandala-layer mandala-layer-5">
          <img src="/images/image_dfad6fd0.png" alt="" />
        </div>
      </div>
      <div className="hero-motif" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="hero-content">
        <p className="hero-eyebrow">{invitation.event.label}</p>
        <h1 id="hero-name">
          {invitation.couple.groom.shortName}
          <span>&amp;</span>
          {invitation.couple.bride.shortName}
        </h1>
        <p className="hero-date">
          {eventDate.charAt(0).toUpperCase() + eventDate.slice(1)}
        </p>
      </div>
    </section>
  );
}
