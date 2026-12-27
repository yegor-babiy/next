import { Route } from "next";

export const homePath = (): Route => "/";

export const ticketsPath = (): Route => "/tickets";

export const ticketPath = (ticketId: string): Route =>
  `/tickets/${ticketId}` as Route;

export const ticketEditPath = (ticketId: string): Route =>
  `/tickets/${ticketId}/edit` as Route;

export const ticketsByOrganizationPath = () => "/tickets/organization" as Route;

export const signUpPath = (): Route => "/sign-up" as Route;

export const emailVerificationPath = (): Route =>
  "/email-verification" as Route;

export const signInPath = (): Route => "/sign-in" as Route;

export const signOutPath = (): Route => "/sign-out" as Route;

export const passwordForgotPath = (): Route => "/password-forgot" as Route;

export const passwordResetPath = (token: string): Route =>
  `/password-reset/${token}` as Route;

export const accountProfilePath = (): Route => "/account/profile" as Route;

export const accountPasswordPath = (): Route => "/account/password" as Route;

export const organizationPath = (): Route => "/organization" as Route;

export const onboardingPath = (): Route => "/onboarding" as Route;

export const organizationCreatePath = (): Route =>
  "/organization/create" as Route;

export const membershipsPath = (organizationId: string) =>
  `/organization/${organizationId}/memberships` as Route;

export const selectActiveOrganizationPath = (): Route =>
  "/onboarding/select-active-organization" as Route;
