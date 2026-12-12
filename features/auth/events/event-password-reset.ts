import { eventType, staticSchema } from "inngest";
import { sendEmailPasswordReset } from "@/features/auth/emails/send-email-password-reset";
import { inngest } from "@/lib/inngest";
import { prisma } from "@/lib/prisma";
import { generatePasswordResetLink } from "../utils/generate-password-reset-link";

type PasswordResetPayload = { userId: string };

export const appPasswordReset = eventType("app/password.password-reset", {
  schema: staticSchema<PasswordResetPayload>()
});

export const passwordResetFunction = inngest.createFunction(
  { id: "send-password-reset", triggers: [appPasswordReset] },
  async ({ event }) => {
    const { userId } = event.data;

    const user = await prisma.user.findUniqueOrThrow({
      where: { id: userId }
    });

    const passwordResetLink = await generatePasswordResetLink(user.id);

    const result = await sendEmailPasswordReset(
      user.username,
      user.email,
      passwordResetLink
    );

    if (result.error) {
      throw new Error(`${result.error.name}: ${result.error.message}`);
    }

    return { event, body: result };
  }
);
