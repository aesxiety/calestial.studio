"use client";

import { useSearchParams } from "next/navigation";
import type { InvitationData } from "@/types/invitation";

type InvitationCoverProps = {
  data: InvitationData["cover"];
  onOpen: () => void;
  coupleNames?: {
    groom: string;
    bride: string;
  };
};

export function InvitationCover({ data, onOpen, coupleNames }: InvitationCoverProps) {
  const searchParams = useSearchParams();
  const rawGuest = searchParams.get("to")?.trim();
  const guestName =
    rawGuest && rawGuest.length <= 60
      ? rawGuest
      : data.guestName;

  return (
    <section className="invitation-cover invitation-cover-fixed" aria-label="Sampul undangan">
      <div className="cover-orbit cover-orbit-left" aria-hidden="true" />
      <div className="cover-orbit cover-orbit-right" aria-hidden="true" />
      <div className="cover-content">
        {data.eyebrow ? <p className="cover-eyebrow">{data.eyebrow}</p> : null}
        <p className="cover-intro">{data.introLabel ?? "The Wedding of"}</p>
        <h1>
          {coupleNames?.groom ?? "Mempelai"}
          <span>&amp;</span>
          {coupleNames?.bride ?? "Pasangan"}
        </h1>
        {data.guestLabel ? (
          <p className="cover-label">{data.guestLabel}</p>
        ) : null}
        <p className="cover-guest">{guestName}</p>
        <button type="button" className="button-primary" onClick={onOpen}>
          <span aria-hidden="true">✦</span>
          {data.buttonLabel}
        </button>
      </div>
    </section>
  );
}
