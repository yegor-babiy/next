"use client";

import { LucideLoaderCircle, LucideLogOut } from "lucide-react";
import { useEffect, useState } from "react";
import { useConfirmDialog } from "@/components/confirm-dialog";
import { Button } from "@/components/ui/button";
import { deleteMembership } from "../actions/delete-membership";
import { revalidateMemberships } from "../actions/revalidate-memberships";

type MembershipDeleteButtonProps = {
  organizationId: string;
  userId: string;
};

export const MembershipDeleteButton = ({
  organizationId,
  userId
}: MembershipDeleteButtonProps) => {
  const [status, setStatus] = useState<"SUCCESS" | undefined>();

  const [deleteButton, deleteDialog] = useConfirmDialog({
    action: deleteMembership.bind(null, { organizationId, userId }),
    trigger: isPending => (
      <Button variant="destructive" size="icon">
        {isPending ? (
          <LucideLoaderCircle className="w-4 h-4 animate-spin" />
        ) : (
          <LucideLogOut className="w-4 h-4" />
        )}
      </Button>
    ),
    onSuccess: result => {
      if (result?.status === "SUCCESS") {
        setStatus("SUCCESS");
      }
    }
  });

  useEffect(() => {
    if (status === "SUCCESS") {
      const revalidateOrgs = async () => {
        await revalidateMemberships(organizationId);
      };
      revalidateOrgs();
    }

    return () => {
      setStatus(undefined);
    };
  }, [status, organizationId]);

  return (
    <>
      {deleteDialog}
      {deleteButton}
    </>
  );
};
