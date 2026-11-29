import type { Metadata } from "next";
import { CompanySite } from "./_components/CompanySite";
import { HealthcareSite } from "./_components/HealthcareSite";
import {
  buildSiteConfig,
  detectExperience,
  type Experience,
  type SearchParamsInput,
} from "./_lib/site-config";

// The experience depends on the request host and on runtime env, so render per request.
export const dynamic = "force-dynamic";

const SEO: Record<
  Experience,
  { title: string; description: string; image: string; imageAlt: string }
> = {
  healthcare: {
    title: "Flowtra Healthcare | Insurance revenue and HIS for hospitals",
    description:
      "Flowtra follows every insured claim for Indian private hospitals: pre-auth, TPA queries and IHX work drafted for your staff to submit, and every rupee traced to its source. Add Flowtra HIS for OP, IP, billing and discharge on one record.",
    image: "/screens/v2/ri_home_needs_attention.png",
    imageAlt: "Flowtra insurance desk home with claims that need attention",
  },
  company: {
    title: "Flowtra Intelligence | Software for hospital revenue and operations",
    description:
      "Flowtra Intelligence builds Flowtra Healthcare: insurance revenue control and a hospital information system for Indian private hospitals.",
    image: "/screens/v2/ri_revenue_board.png",
    imageAlt: "Flowtra Healthcare revenue board",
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
