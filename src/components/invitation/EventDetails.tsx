import type { InvitationData } from "@/types/invitation";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

type EventDetailsProps = {
  data: InvitationData["event"];
};

export function EventDetails({ data }: EventDetailsProps) {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${data.venue}, ${data.address}`)}`;
  const eventDate = new Date(`${data.date}T12:00:00`);
  const day = eventDate.toLocaleDateString("id-ID", { day: "2-digit" });
  const weekday = eventDate.toLocaleDateString("id-ID", { weekday: "long" });
  const monthYear = eventDate.toLocaleDateString("id-ID", {
    month: "long",
    year: "numeric",
  });
  const startTime = data.startTime.slice(11, 16);

  return (
    <section className="event-section" aria-labelledby="event-heading">
      <SectionHeading id="event-heading" eyebrow={data.sectionLabel ?? "Waktu &amp; Tempat"} title={data.label} />
      <div className="event-grid">
        <article className="event-card">
          <p className="event-label">Tanggal</p>
          <strong>{day}</strong>
          <p>{weekday} · {monthYear}</p>
        </article>
        <article className="event-card">
          <p className="event-label">Pukul</p>
          <strong>{startTime}</strong>
          <p>{data.endTime ? data.endLabel ?? "Sampai selesai" : "Waktu acara"}</p>
        </article>
        <article className="event-card event-card-wide">
          <p className="event-label">Lokasi</p>
          <h3>{data.venue}</h3>
          <p>{data.address}</p>
          <Button href={mapUrl} aria-label="Google Maps" target="_blank" rel="noopener noreferrer">
            {data.mapLabel ?? "Buka Peta"}
          </Button>
        </article>
      </div>
    </section>
  );
}
