/**
 * /book-demo: the demo-request form, on both experiences (host or `?site=` decides
 * the header and footer). Every "Book a demo" button on the site links here.
 */
import type { Metadata } from "next";
import { DemoRequestForm } from "../_components/DemoRequestForm";
import { SiteFooter, SiteHeader } from "../_components/SiteChrome";
import { buildSiteConfig, resolveSite, type SearchParamsInput } from "../_lib/site-config";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchParamsInput;
}): Promise<Metadata> {
  const { experience } = await resolveSite(searchParams);
  const brand = experience === "healthcare" ? "Flowtra Healthcare" : "Flowtra Intelligence";
  return {
    title: `Book a demo | ${brand}`,
    description:
      "Ask for the free Insurance Revenue Recovery Assessment from Flowtra Healthcare, within days of connecting, then a free 60-day pilot, or a 30-minute demo on our demo hospital. We call you within one working day.",
  };
}

export default async function BookDemoPage({ searchParams }: { searchParams: SearchParamsInput }) {
  const site = await resolveSite(searchParams);
  const config = buildSiteConfig(site);
  const sibling =
    site.experience === "healthcare"
      ? { label: "Flowtra Intelligence", href: config.companyUrl }
      : { label: "Flowtra Healthcare", href: config.healthcareUrl };

  return (
    <div className="site-shell">
      <SiteHeader experience={site.experience} nav={[]} cta={{ label: "Back to home", href: config.homeHref }} />

      <main id="top" className="demo-page">
        <section className="dark-hero demo-hero">
          <div className="container demo-grid">
            <div className="demo-intro">
              <p className="pill">Book a demo</p>
              <h1>
                See Flowtra <em>on a hospital like yours.</em>
              </h1>
              <div className="dark-hero-lead">
                <p>
                  Tell us a little about your hospital. We call you within one working day to fix a
                  time.
                </p>
              </div>
              <ol className="demo-steps">
                <li>
                  <strong>A 30-minute demo</strong> on our demo hospital, with invented patients and
                  claims.
                </li>
                <li>
                  <strong>The free Insurance Revenue Recovery Assessment</strong> within days, read
                  back through your own payer portals and payer mail, then the free 60-day pilot on
                  your own insured claims.
                </li>
              </ol>
              <p className="demo-fallback">
                Prefer email? <a href={`mailto:${config.contact.email}`}>{config.contact.email}</a>
              </p>
            </div>

            <div className="demo-card">
              <DemoRequestForm experience={site.experience} contactEmail={config.contact.email} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter experience={site.experience} siblingSite={sibling} />
    </div>
  );
}
