"use server";

import z from "zod";
import {
  ActionState,
  fromErrorToActionState,
  toActionState
} from "@/components/form/utils/to-action-state";
import { inngest } from "@/lib/inngest";
import { appPasswordReset } from "../events/event-password-reset";
import { getAuthOrRedirect } from "../queries/get-auth-or-redirect";
import { verifyPasswordHash } from "../utils/hash-and-verify";

const passwordChangeSchema = z.object({
  password: z.string().min(6).max(191)
});

export const passwordChange = async (
  _actionState: ActionState,
  formData: FormData
) => {
  const auth = await getAuthOrRedirect();

  try {
    const { password } = passwordChangeSchema.parse(
      Object.fromEntries(formData)
    );

    const validPassword = await verifyPasswordHash(
      auth.user.passwordHash,
      password
    );

    if (!validPassword) {
      return toActionState("ERROR", "Incorrect password", formData);
    }

    await inngest.send(appPasswordReset.create({ userId: auth.user.id }));
  } catch (error) {
    return fromErrorToActionState(error, formData);
  }

  return toActionState("SUCCESS", "Check your email for reset a reset link");
};
