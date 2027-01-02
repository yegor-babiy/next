import { Prisma } from "@/lib/generated/prisma/client";

export type TicketWithMetadata = Prisma.TicketGetPayload<{
  include: {
    user: {
      select: { username: true };
    };
  };
}> & {
  permission: {
    canDeleteTicket: boolean;
  };
};
