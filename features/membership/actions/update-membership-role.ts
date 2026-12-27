"use server";

import { revalidatePath } from "next/cache";
import { toActionState } from "@/components/form/utils/to-action-state";
import { MembershipRole } from "@/lib/generated/prisma/enums";
import { prisma } from "@/lib/prisma";
import { membershipsPath } from "@/paths";
import { getAdminOrRedirect } from "../queries/get-admin-or-redirect";
import { getMemberships } from "../queries/get-memberships";

export const updateMembershipRole = async ({
  userId,
  organizationId,
  membershipRole
}: {
  userId: string;
  organizationId: string;
  membershipRole: MembershipRole;
}) => {
  await getAdminOrRedirect(organizationId);

  const memberships = await getMemberships(organizationId);

  const targetmembership = (memberships || []).find(
    membership => membership.userId === userId
  );

  if (!targetmembership) {
    return toActionState("ERROR", "Membership not found");
  }

  const adminMemberships = (memberships ?? []).filter(
    membership => membership.membershipRole === "ADMIN"
  );

  const removesAdmin = targetmembership.membershipRole === "ADMIN";
  const isLastAdmin = adminMemberships.length <= 1;

  if (removesAdmin && isLastAdmin) {
    return toActionState(
      "ERROR",
      "You cannot remove the last admin of an organization"
    );
  }

  await prisma.membership.update({
    where: {
      membershipId: {
        userId,
        organizationId
      }
    },
    data: {
      membershipRole
    }
  });

  revalidatePath(membershipsPath(organizationId));

  return toActionState("SUCCESS", "The role has been updated");
};
