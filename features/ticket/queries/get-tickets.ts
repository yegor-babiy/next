import { getAuth } from "@/features/auth/queries/get-auth";
import { isOwner } from "@/features/auth/utils/is-owner";
import { getActiveOrganization } from "@/features/organization/queries/get-active-organization";
import { getOrganizationsByUser } from "@/features/organization/queries/get-organizations-by-user";
import { prisma } from "@/lib/prisma";
import { TICKET_PAGE_SIZE } from "../constants";
import { ParsedSearchParams } from "../search-params";

export const getTickets = async (
  userId: string | undefined,
  byOrganization: boolean,
  searchParams: ParsedSearchParams
) => {
  const { user } = await getAuth();
  const activeOrganization = await getActiveOrganization();

  const isValidSize =
    searchParams && TICKET_PAGE_SIZE.includes(searchParams.size);

  if (!isValidSize) {
    return {
      list: [],
      metadata: { count: 0, hasNextPage: false }
    };
  }
  const where = {
    userId,
    ...(typeof searchParams.search === "string" && {
      title: {
        contains: searchParams.search,
        mode: "insensitive" as const
      }
    }),
    ...(searchParams.switch &&
      activeOrganization && {
        organizationId: activeOrganization.id
      }),
    ...(byOrganization && activeOrganization
      ? {
          organizationId: activeOrganization.id
        }
      : {})
  };

  const skip = searchParams.page * searchParams.size;
  const take = searchParams.size;

  const [tickets, count] = await prisma.$transaction([
    prisma.ticket.findMany({
      where,
      skip,
      take,
      orderBy: {
        [searchParams.sortKey]: searchParams.sortValue
      },
      include: {
        user: {
          select: {
            username: true
          }
        }
      }
    }),
    prisma.ticket.count({ where })
  ]);

  const organizationByUser = await getOrganizationsByUser();

  return {
    list: tickets.map(ticket => {
      const organization = organizationByUser.find(
        organization => organization.id === ticket.organizationId
      );

      return {
        ...ticket,
        permission: {
          canDeleteTicket:
            isOwner(user, ticket) &&
            !!organization?.membershipByUser?.canDeleteTicket
        }
      };
    }),
    metadata: {
      count,
      hasNextPage: count > skip + take
    }
  };
};
