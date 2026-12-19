"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { InvitationData } from "@/types/invitation";
import { ClosingSection } from "@/components/invitation/ClosingSection";
import { CoupleProfiles } from "@/components/invitation/CoupleProfiles";
import { Countdown } from "@/components/invitation/Countdown";
import { EventDetails } from "@/components/invitation/EventDetails";
import { FooterLinks } from "@/components/invitation/FooterLinks";
import { Gallery } from "@/components/invitation/Gallery";
import { GiftSection } from "@/components/invitation/GiftSection";
import { InvitationCover } from "@/components/invitation/InvitationCover";
import { InvitationHero } from "@/components/invitation/InvitationHero";
import { QuoteSection } from "@/components/invitation/QuoteSection";
import { WelcomeSection } from "@/components/invitation/WelcomeSection";
import { WishesSection } from "@/components/invitation/WishesSection";
import { MusicPlayer } from "@/components/invitation/MusicPlayer";

type BalineseClassicTemplateProps = {
  invitation: InvitationData;
};

export function BalineseClassicTemplate({
  invitation,
}: BalineseClassicTemplateProps) {
  const [isOpen, setIsOpen] = useState(false);
  const templateRef = useRef<HTMLDivElement>(null);

  gsap.registerPlugin(ScrollTrigger, useGSAP);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useGSAP(
    () => {
      if (!isOpen) return;

      gsap.utils.toArray<HTMLElement>(".reveal-section").forEach((section) => {
        gsap.from(section, {
          opacity: 0,
          y: 28,
          duration: 0.75,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 86%",
            once: true,
          },
        });
      });
    },
    { scope: templateRef, dependencies: [isOpen] },
  );

  return (
    <div ref={templateRef}>
      {!isOpen ? (
        <InvitationCover
          data={invitation.cover}
          coupleNames={{
            groom: invitation.couple.groom.shortName ?? invitation.couple.groom.fullName,
            bride: invitation.couple.bride.shortName ?? invitation.couple.bride.fullName,
          }}
          onOpen={() => {
            setIsOpen(true);
          }}
        />
      ) : null}
      <main className={`invitation-template ${isOpen ? "invitation-open" : "invitation-hidden"}`}>
        <InvitationHero invitation={invitation} />
        <div className="countdown-wrap reveal-section">
          <Countdown data={invitation.countdown} />
        </div>
        <div className="reveal-section"><WelcomeSection data={invitation.welcome} /></div>
        <div className="reveal-section"><CoupleProfiles couple={invitation.couple} /></div>
        <div className="reveal-section"><QuoteSection data={invitation.quote} /></div>
        <div className="reveal-section"><EventDetails data={invitation.event} /></div>
        <div className="reveal-section"><GiftSection data={invitation.gift} /></div>
        <div className="reveal-section"><Gallery data={invitation.gallery} /></div>
        <div className="reveal-section">
          <WishesSection data={invitation.wishes} storageKey={invitation.slug} />
        </div>
        <div className="reveal-section"><ClosingSection data={invitation.closing} /></div>
        <FooterLinks data={invitation.footer} />
      </main>
      {isOpen && invitation.music?.enabled !== false ? (
        <MusicPlayer />
      ) : null}
    </div>
  );
}
