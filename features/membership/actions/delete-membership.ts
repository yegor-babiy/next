"use server";

import {
  fromErrorToActionState,
  toActionState
} from "@/components/form/utils/to-action-state";
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect";
import { prisma } from "@/lib/prisma";
import { getMemberships } from "../queries/get-memberships";

export const deleteMembership = async ({
  organizationId,
  userId
}: {
  userId: string;
  organizationId: string;
}) => {
  await getAuthOrRedirect();

  const memberships = await getMemberships(organizationId);

  const isLastMembership = (memberships ?? []).length === 1;

  if (isLastMembership) {
    return toActionState(
      "ERROR",
      "You can't delete the last membership of an organization"
    );
  }

  try {
    await prisma.membership.delete({
      where: {
        membershipId: { userId, organizationId }
      }
    });
  } catch (error) {
    return fromErrorToActionState(error);
  }

  return toActionState("SUCCESS", "The membership has been deleted");
};
