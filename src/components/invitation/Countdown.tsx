"use client";

import { useEffect, useState } from "react";
import type { InvitationData } from "@/types/invitation";

type CountdownProps = {
  data: InvitationData["countdown"];
};

export function Countdown({ data }: CountdownProps) {
  const [remaining, setRemaining] = useState({
    days: 301,
    hours: 12,
    minutes: 44,
    seconds: 8,
  });

  useEffect(() => {
    if (!data.enabled) return;

    const update = () => {
      const target = new Date(data.target).getTime();
      const distance = Math.max(0, target - Date.now());
      setRemaining({
        days: Math.floor(distance / 86_400_000),
        hours: Math.floor((distance / 3_600_000) % 24),
        minutes: Math.floor((distance / 60_000) % 60),
        seconds: Math.floor((distance / 1000) % 60),
      });
    };

    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, [data.enabled, data.target]);

  if (!data.enabled) return null;

  return (
    <div className="countdown" aria-label="Hitung mundur acara">
      {[
        [remaining.days, "Hari"],
        [remaining.hours, "Jam"],
        [remaining.minutes, "Menit"],
        [remaining.seconds, "Detik"],
      ].map(([value, label]) => (
        <div className="countdown-unit" key={label}>
          <strong>{String(value).padStart(2, "0")}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
