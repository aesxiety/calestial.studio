"use client";

import { useState } from "react";
import type { InvitationData } from "@/types/invitation";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionShell } from "@/components/ui/SectionShell";

type GiftSectionProps = {
  data: InvitationData["gift"];
};

export function GiftSection({ data }: GiftSectionProps) {
  const [copiedAccount, setCopiedAccount] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  if (!data) return null;

  const copyAccount = async (accountNumber: string) => {
    setCopiedAccount(null);
    setCopyStatus("loading");
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(accountNumber);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = accountNumber;
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";
        document.body.appendChild(textArea);
        textArea.select();
        const copied = document.execCommand("copy");
        textArea.remove();
        if (!copied) throw new Error("Clipboard unavailable");
      }
      setCopiedAccount(accountNumber);
      setCopyStatus("success");
      window.setTimeout(() => setCopiedAccount(null), 1800);
    } catch {
      setCopiedAccount(null);
      setCopyStatus("error");
    }
  };

  return (
    <SectionShell>
      <SectionHeading eyebrow={data.eyebrow ?? "Tanda Kasih"} title={data.title ?? "Wedding Gift"} />
      <p className="gift-message">{data.message}</p>
      <div className="gift-grid">
        {data.methods.map((method) => (
          <article className="gift-card" key={method.accountNumber}>
            {method.label ? <p className="gift-bank">{method.label}</p> : null}
            <strong>{method.accountNumber}</strong>
            <p>A.n. {method.accountName}</p>
            <button
              type="button"
              className="button-secondary"
              onClick={() => copyAccount(method.accountNumber)}
            >
              {copyStatus === "loading" && copiedAccount === null
                ? "Menyalin..."
                : copiedAccount === method.accountNumber
                  ? "Berhasil Disalin"
                  : copyStatus === "error"
                    ? "Gagal Menyalin"
                    : "Salin Rekening"}
            </button>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
