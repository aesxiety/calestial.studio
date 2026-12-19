import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BalineseClassicTemplate } from "@/components/templates/BalineseClassic/Template";
import { getInvitationBySlug, invitations } from "@/data/invitations";

type InvitePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return invitations.map(({ slug }) => ({ slug }));
}

async function InviteContent({ params }: InvitePageProps) {
  const { slug } = await params;

  const invitation = getInvitationBySlug(slug);
  if (!invitation) {
    notFound();
  }

  return <BalineseClassicTemplate invitation={invitation} />;
}

export default function InvitePage({ params }: InvitePageProps) {
  return (
    <Suspense fallback={<main className="loading-shell">Memuat undangan...</main>}>
      <InviteContent params={params} />
    </Suspense>
  );
}
