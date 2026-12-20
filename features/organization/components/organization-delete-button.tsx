"use client";

import { LucideLoaderCircle, LucideTrash } from "lucide-react";
import { useEffect, useState } from "react";
import { useConfirmDialog } from "@/components/confirm-dialog";
import { Button } from "@/components/ui/button";
import { deleteOrganization } from "../actions/delete-organization";
import { revalidateOrganizations } from "../actions/revalidate-organizations";

type OrganizationDeleteButtonProps = {
  organizationId: string;
};

export const OrganizationDeleteButton = ({
  organizationId
}: OrganizationDeleteButtonProps) => {
  const [status, setStatus] = useState<"SUCCESS" | undefined>();

  const [deleteButton, deleteDialog] = useConfirmDialog({
    action: deleteOrganization.bind(null, organizationId),
    trigger: isPending => (
      <Button variant="destructive" size="icon">
        {isPending ? (
          <LucideLoaderCircle className="w-4 h-4 animate-spin" />
        ) : (
          <LucideTrash className="w-4 h-4" />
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
        await revalidateOrganizations();
      };
      revalidateOrgs();
    }

    return () => {
      setStatus(undefined);
    };
  }, [status]);

  console.log("status", status);

  return (
    <>
      {deleteDialog}
      {deleteButton}
    </>
  );
};
