/**
 * Runtime configuration for the public site.
 *
 * One deployment serves two experiences: the company site (flowtraintelligence.com)
 * and the healthcare product site (healthcare.flowtraintelligence.com). Which one a
 * request gets is decided by `?site=`, then FLOWTRA_SITE_VARIANT, then the host name.
 *
 * Everything the owner has to supply (phone, video links) comes from environment
 * variables. When one is unset, the page leaves that element out rather than showing
 * an invented value. The live-demo link defaults to the hosted demo hospital.
 */
import { headers } from "next/headers";

export type Experience = "company" | "healthcare";

export type SearchParamsInput = Promise<Record<string, string | string[] | undefined>>;

export const CONTACT_EMAIL = "contact@flowtraintelligence.com";

const DEFAULT_COMPANY_URL = "https://flowtraintelligence.com";
/** The hosted demo hospital (invented patients); opens without a sign-in. */
const DEFAULT_DEMO_URL = "https://try.flowtra.app";

export type VideoLink = { title: string; summary: string; url: string };

/** Walkthrough videos the site knows about. Each renders only when its URL is set. */
const VIDEO_SLOTS: { env: string; title: string; summary: string }[] = [
  {
    env: "FLOWTRA_VIDEO_RI_OVERVIEW",
    title: "Revenue Intelligence overview",
    summary: "The insurance desk's day: what needs attention, the claims list and the work queue.",
  },
  {
    env: "FLOWTRA_VIDEO_PREAUTH_QUERIES",
    title: "Pre-auth and queries",
    summary: "From the case file to a pre-auth draft on the payer portal, and a payer query answered with its documents.",
  },
  {
    env: "FLOWTRA_VIDEO_REVENUE_BOARD",
    title: "Revenue board",
    summary: "Every insured stay as one story, with each amount traced to its source.",
  },
  {
    env: "FLOWTRA_VIDEO_HIS",
    title: "Flowtra HIS journeys",
    summary: "Registration, OPD, admission, ward, billing and discharge on one record.",
  },
];

function readEnv(name: string): string | undefined {
  const value = process.env[name]?.trim();
  return value ? value : undefined;
}

function trimTrailingSlash(value: string): string {
  return value.replace(/\/+$/, "");
}

function readSingle(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function mailto(subject: string): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
}

/**
 * Which experience a request gets, and whether it was forced with `?site=` (then
 * internal links carry the same parameter so the visitor stays in that experience).
 */
export type SiteRequest = { experience: Experience; forced: boolean };

export function buildSiteConfig(site?: SiteRequest) {
  const siteQuery = site?.forced ? `?site=${site.experience}` : "";

  const variant = readEnv("FLOWTRA_SITE_VARIANT");
  const configuredVariant: Experience | undefined =
    variant === "healthcare" || variant === "company" ? variant : undefined;

  const companyUrl = trimTrailingSlash(readEnv("FLOWTRA_COMPANY_URL") ?? DEFAULT_COMPANY_URL);
  const healthcareUrl = trimTrailingSlash(
    readEnv("FLOWTRA_HEALTHCARE_URL") ?? `${companyUrl}/?site=healthcare`,
  );

  // The company page's founder block renders only when a name is set.
  const founderName = readEnv("FLOWTRA_FOUNDER_NAME");
  const founder = founderName
    ? {
        name: founderName,
        title: readEnv("FLOWTRA_FOUNDER_TITLE"),
        note: readEnv("FLOWTRA_FOUNDER_NOTE"),
      }
    : undefined;

  const phone = readEnv("FLOWTRA_CONTACT_PHONE");
  const phoneDigits = phone?.replace(/[^\d]/g, "");

  const videos: VideoLink[] = VIDEO_SLOTS.flatMap((slot) => {
    const url = readEnv(slot.env);
    return url ? [{ title: slot.title, summary: slot.summary, url }] : [];
  });

  return {
    configuredVariant,
    companyUrl,
    healthcareUrl,
    /** "Try the live demo": a secondary CTA only; "Book a demo" stays primary. */
    demoUrl: readEnv("FLOWTRA_DEMO_URL") ?? DEFAULT_DEMO_URL,
    homeHref: `/${siteQuery}`,
    contact: {
      email: CONTACT_EMAIL,
      /** Every "Book a demo" goes to the request form (a mailto loses visitors without a mail app). */
      bookDemoHref: `/book-demo${siteQuery}`,
      walkthroughHref: mailto("Flowtra walkthrough video"),
      phone,
      phoneHref: phoneDigits ? `tel:+${phoneDigits}` : undefined,
      whatsappHref: phoneDigits ? `https://wa.me/${phoneDigits}` : undefined,
    },
    videos,
    founder,
  };
}

export type SiteConfig = ReturnType<typeof buildSiteConfig>;

export async function resolveSite(searchParamsInput: SearchParamsInput): Promise<SiteRequest> {
  const forced = readSingle((await searchParamsInput).site)?.toLowerCase();
  if (forced === "healthcare" || forced === "company") {
    return { experience: forced, forced: true };
  }

  const { configuredVariant } = buildSiteConfig();
  if (configuredVariant) {
    return { experience: configuredVariant, forced: false };
  }

  const requestHeaders = await headers();
  const host = (requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "")
    .toLowerCase();
  return { experience: host.startsWith("healthcare.") ? "healthcare" : "company", forced: false };
}
