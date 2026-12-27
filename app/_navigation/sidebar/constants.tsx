import {
  LucideBook,
  LucideBookCopy,
  LucideCircleUser,
  LucideLibrary,
  LucideUsers
} from "lucide-react";
import {
  accountProfilePath,
  homePath,
  organizationPath,
  ticketsByOrganizationPath,
  ticketsPath
} from "@/paths";
import { NavItem } from "./types";

export const navItems: NavItem[] = [
  {
    title: "All Tickets",
    icon: <LucideLibrary />,
    href: homePath(),
    matches: (currentPath: string) => homePath() === currentPath
  },
  {
    title: "Our Tickets",
    icon: <LucideBookCopy />,
    href: ticketsByOrganizationPath(),
    matches: (currentPath: string) => ticketsByOrganizationPath() == currentPath
  },
  {
    title: "My Tickets",
    icon: <LucideBook />,
    href: ticketsPath(),
    matches: (currentPath: string) => ticketsPath() === currentPath
  },
  {
    separator: true,
    title: "Account",
    icon: <LucideCircleUser />,
    href: accountProfilePath(),
    matches: (currentPath: string) => /account\/.*/.test(currentPath)
  },
  {
    title: "Organization",
    icon: <LucideUsers />,
    href: organizationPath(),
    matches: (currentPath: string) => organizationPath() === currentPath
  }
];

export const closedClassName =
  "text-background opacity-0 transition-all duration-300 group-hover:z-40 group-hover:ml-4 group-hover:rounded group-hover:bg-foreground group-hover:p-2 group-hover:opacity-100";
