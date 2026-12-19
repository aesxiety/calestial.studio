import { Suspense } from "react";
import { BalineseClassicTemplate } from "@/components/templates/BalineseClassic/Template";
import { exampleInvitation } from "@/data/invitations";

export default function Home() {
  return (
    <Suspense fallback={<main className="loading-shell">Memuat undangan...</main>}>
      <BalineseClassicTemplate invitation={exampleInvitation} />
    </Suspense>
  );
}
