"use client";

import { useEffect, useState, type FormEvent } from "react";
import type { InvitationData } from "@/types/invitation";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionShell } from "@/components/ui/SectionShell";

type WishesSectionProps = {
  data: InvitationData["wishes"];
  storageKey: string;
};

type Wish = {
  name: string;
  message: string;
  createdAt: string;
};

type RSVP = {
  name: string;
  attendance: "hadir" | "tidak-hadir";
  guests: number;
};

const WISHES_KEY = "balinese-invitation-wishes";
const RSVP_KEY = "balinese-invitation-rsvp";

export function WishesSection({ data, storageKey }: WishesSectionProps) {
  const wishesStorageKey = `${WISHES_KEY}-${storageKey}`;
  const rsvpStorageKey = `${RSVP_KEY}-${storageKey}`;
  const [wishes, setWishes] = useState<Wish[]>(data.initialWishes ?? []);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [wishError, setWishError] = useState("");
  const [wishStatus, setWishStatus] = useState<"idle" | "loading" | "success">("idle");
  const [rsvpName, setRsvpName] = useState("");
  const [attendance, setAttendance] = useState<RSVP["attendance"]>("hadir");
  const [guestCount, setGuestCount] = useState(1);
  const [rsvpError, setRsvpError] = useState("");
  const [rsvpStatus, setRsvpStatus] = useState<"idle" | "loading" | "success">("idle");
  const [savedRSVP, setSavedRSVP] = useState<RSVP | null>(null);

  useEffect(() => {
    const restoreStoredData = window.setTimeout(() => {
      try {
        const storedWishes = window.localStorage.getItem(wishesStorageKey);
        const storedRSVP = window.localStorage.getItem(rsvpStorageKey);
        if (storedWishes) {
          const parsed = JSON.parse(storedWishes);
          if (Array.isArray(parsed)) setWishes(parsed as Wish[]);
        }
        if (storedRSVP) setSavedRSVP(JSON.parse(storedRSVP) as RSVP);
      } catch {
        // Keep the in-memory defaults if browser storage is unavailable.
      }
    }, 0);

    return () => window.clearTimeout(restoreStoredData);
  }, [rsvpStorageKey, wishesStorageKey]);

  if (!data.enabled) return null;

  const submitWish = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanName = name.trim();
    const cleanMessage = message.trim();

    if (cleanName.length < 2) {
      setWishError("Nama minimal 2 karakter.");
      return;
    }
    if (cleanMessage.length < 5) {
      setWishError("Ucapan minimal 5 karakter.");
      return;
    }

    setWishError("");
    setWishStatus("loading");
    await new Promise((resolve) => window.setTimeout(resolve, 500));

    const nextWishes: Wish[] = [
      { name: cleanName, message: cleanMessage, createdAt: "Baru saja" },
      ...wishes,
    ];
    setWishes(nextWishes);
    try {
      window.localStorage.setItem(wishesStorageKey, JSON.stringify(nextWishes));
    } catch {
      // The visible in-memory list remains available.
    }
    setName("");
    setMessage("");
    setWishStatus("success");
  };

  const submitRSVP = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanName = rsvpName.trim();

    if (cleanName.length < 2) {
      setRsvpError("Nama minimal 2 karakter.");
      return;
    }
    if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 10) {
      setRsvpError("Jumlah tamu harus antara 1 sampai 10.");
      return;
    }

    setRsvpError("");
    setRsvpStatus("loading");
    await new Promise((resolve) => window.setTimeout(resolve, 600));

    const rsvp: RSVP = {
      name: cleanName,
      attendance,
      guests: guestCount,
    };
    setSavedRSVP(rsvp);
    try {
      window.localStorage.setItem(rsvpStorageKey, JSON.stringify(rsvp));
    } catch {
      // Keep the visible success state if browser storage is unavailable.
    }
    setRsvpStatus("success");
  };

  return (
    <SectionShell surface="jade" id="ucapan">
      <SectionHeading
        id="wishes-heading"
        eyebrow={data.rsvpEyebrow ?? "Konfirmasi Kehadiran"}
        title={data.rsvpTitle ?? "RSVP"}
      />
      <form className="rsvp-form" aria-label="Form konfirmasi kehadiran" onSubmit={submitRSVP}>
        <label>
          Nama tamu
          <input
            type="text"
            name="rsvpName"
            placeholder="Nama Anda"
            value={rsvpName}
            onChange={(event) => setRsvpName(event.target.value)}
            required
            maxLength={60}
          />
        </label>
        <label>
          Konfirmasi
          <select
            name="attendance"
            value={attendance}
            onChange={(event) =>
              setAttendance(event.target.value as RSVP["attendance"])
            }
          >
            <option value="hadir">Saya akan hadir</option>
            <option value="tidak-hadir">Maaf, saya tidak bisa hadir</option>
          </select>
        </label>
        {attendance === "hadir" ? (
          <label>
            Jumlah tamu
            <input
              type="number"
              name="guestCount"
              min={1}
              max={10}
              value={guestCount}
              onChange={(event) => setGuestCount(Number(event.target.value))}
            />
          </label>
        ) : null}
        {rsvpError ? <p className="form-error" role="alert">{rsvpError}</p> : null}
        <button
          type="submit"
          className="button-primary"
          disabled={rsvpStatus === "loading"}
        >
          {rsvpStatus === "loading"
            ? "Memproses..."
            : rsvpStatus === "success"
              ? "Konfirmasi Tersimpan"
              : "Kirim Konfirmasi"}
        </button>
      </form>
      {savedRSVP ? (
        <p className="form-success" role="status">
          Konfirmasi tersimpan: {savedRSVP.attendance === "hadir"
            ? `Hadir untuk ${savedRSVP.guests} orang`
            : "Tidak dapat hadir"}
        </p>
      ) : null}

      <div className="wishes-divider" aria-hidden="true" />
      <SectionHeading id="wishes-heading" eyebrow="Doa &amp; Harapan" title={data.title} />
      <p className="wishes-prompt">{data.prompt}</p>
      <form className="wishes-form" aria-label="Form ucapan" onSubmit={submitWish}>
        <label>
          Nama
          <input
            type="text"
            name="name"
            placeholder="Nama Anda"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            maxLength={60}
          />
        </label>
        <label>
          Ucapan
          <textarea
            name="message"
            rows={4}
            placeholder="Tuliskan doa dan ucapan..."
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            required
            maxLength={500}
          />
        </label>
        {wishError ? <p className="form-error" role="alert">{wishError}</p> : null}
        <button
          type="submit"
          className="button-primary"
          disabled={wishStatus === "loading"}
        >
          {wishStatus === "loading"
            ? "Mengirim..."
            : wishStatus === "success"
              ? "Ucapan Tersimpan"
              : "Kirim"}
        </button>
      </form>
      {wishes.length ? (
        <div className="wishes-list" aria-live="polite">
          {wishes.map((wish, index) => (
            <article className="wish-card" key={`${wish.name}-${wish.createdAt}-${index}`}>
              <strong>{wish.name}</strong>
              <p>{wish.message}</p>
              <time>{wish.createdAt}</time>
            </article>
          ))}
        </div>
      ) : null}
    </SectionShell>
  );
}
