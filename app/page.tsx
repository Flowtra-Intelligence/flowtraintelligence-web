import type { Metadata } from "next";
import { CompanySite } from "./_components/CompanySite";
import { HealthcareSite } from "./_components/HealthcareSite";
import {
  buildSiteConfig,
  detectExperience,
  type Experience,
  type SearchParamsInput,
} from "./_lib/site-config";

/** Social preview: the attention list on navy, 1200x630 JPEG (crawlers that skip WebP). */
const OG_IMAGE = "/screens/demo/og_share.jpg";

// The experience depends on the request host and on runtime env, so render per request.
export const dynamic = "force-dynamic";

const SEO: Record<
  Experience,
  { title: string; description: string; image: string; imageAlt: string }
> = {
  healthcare: {
    title: "Flowtra Healthcare | Insurance revenue and HIS for hospitals",
    description:
      "Flowtra follows every insured claim for Indian private hospitals: pre-auth, payer queries and payer portal work drafted for your staff to submit, and every rupee traced to its source. Add Flowtra HIS for OP, IP, billing and discharge on one record.",
    image: OG_IMAGE,
    imageAlt: "Flowtra insurance desk home with claims that need attention",
  },
  company: {
    title: "Flowtra Intelligence | Software for hospital revenue and operations",
    description:
      "Flowtra Intelligence builds Flowtra Healthcare: insurance revenue control and a hospital information system for Indian private hospitals.",
    image: OG_IMAGE,
    imageAlt: "Flowtra insurance desk home with claims that need attention",
  },
};

export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchParamsInput;
}): Promise<Metadata> {
  const experience = await detectExperience(searchParams);
  const config = buildSiteConfig();
  const url = experience === "healthcare" ? config.healthcareUrl : config.companyUrl;
  const seo = SEO[experience];
  const siteName = experience === "healthcare" ? "Flowtra Healthcare" : "Flowtra Intelligence";

  return {
    metadataBase: new URL(url),
    title: seo.title,
    description: seo.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url,
      siteName,
      title: seo.title,
      description: seo.description,
      images: [{ url: seo.image, alt: seo.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [seo.image],
    },
  };
}

export default async function Home({ searchParams }: { searchParams: SearchParamsInput }) {
  const experience = await detectExperience(searchParams);
  const config = buildSiteConfig();
  return experience === "healthcare" ? (
    <HealthcareSite config={config} />
  ) : (
    <CompanySite config={config} />
  );
}
