"use server";

import { revalidatePath } from "next/cache";
import { organizationPath } from "@/paths";

export const revalidateOrganizations = async () => {
  revalidatePath(organizationPath());
};
