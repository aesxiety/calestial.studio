"use client";

import Image from "next/image";
import type { InvitationData } from "@/types/invitation";

type CoupleProfilesProps = {
  couple: InvitationData["couple"];
};

function ProfileCard({ profile }: { profile: InvitationData["couple"]["groom"] }) {
  return (
    <article className="profile-card">
      <div className={`profile-portrait portrait-${profile.role}`}>
        {profile.portrait ? (
          <Image
            src={profile.portrait.src}
            alt={profile.portrait.alt}
            fill
            sizes="(max-width: 640px) 58vw, 18rem"
          />
        ) : (
          <span>{profile.shortName?.charAt(0)}</span>
        )}
      </div>
      <p className="profile-role">{profile.roleLabel}</p>
      <h3>{profile.fullName}</h3>
      {profile.parentMessage ? <p>{profile.parentMessage}</p> : null}
      {profile.parents?.map((parent) => (
        <p key={parent}>{parent}</p>
      ))}
      {profile.address ? <p className="profile-address">{profile.address}</p> : null}
    </article>
  );
}

export function CoupleProfiles({ couple }: CoupleProfilesProps) {
  return (
    <section className="couple-section" aria-label="Profil mempelai">
      <div className="couple-grid">
        <ProfileCard profile={couple.groom} />
        <div className="couple-connector" aria-label="dan">
          <span>dan</span>
        </div>
        <ProfileCard profile={couple.bride} />
      </div>
    </section>
  );
}
