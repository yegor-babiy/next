import { serve } from "inngest/next";
import { emailVerificationFunction } from "@/features/auth/events/event-email-verification";
import { passwordResetFunction } from "@/features/auth/events/event-password-reset";
import { inngest } from "@/lib/inngest";

export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [passwordResetFunction, emailVerificationFunction]
});
