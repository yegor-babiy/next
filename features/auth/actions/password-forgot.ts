"use server";

import z from "zod";
import {
  ActionState,
  fromErrorToActionState,
  toActionState
} from "@/components/form/utils/to-action-state";
import { inngest } from "@/lib/inngest";
import { prisma } from "@/lib/prisma";
import { appPasswordReset } from "../events/event-password-reset";

const passwordForgotSchema = z.object({
  email: z.email().min(1, "Is required").max(191)
});

export const passwordForgot = async (
  _actionState: ActionState,
  formData: FormData
) => {
  try {
    const { email } = passwordForgotSchema.parse(Object.fromEntries(formData));

    const user = await prisma.user.findUnique({
      where: { email }
    });

    if (!user) {
      return toActionState("ERROR", "Incorrect email", formData);
    }

    await inngest.send(appPasswordReset.create({ userId: user.id }));
  } catch (error) {
    return fromErrorToActionState(error, formData);
  }

  return toActionState("SUCCESS", "Check your email for reset a reset link");
};
