import type { InvitationData } from "@/types/invitation";
import { exampleInvitation } from "@/data/invitations/example";
import { wiraRakaInvitation } from "@/data/invitations/wira-raka";

export { exampleInvitation, wiraRakaInvitation };

export const invitations: readonly InvitationData[] = [
  exampleInvitation,
  wiraRakaInvitation,
];

export function getInvitationBySlug(slug: string): InvitationData | undefined {
  return invitations.find((invitation) => invitation.slug === slug);
}
