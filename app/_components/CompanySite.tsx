/**
 * flowtraintelligence.com: the company site. Short on purpose; its job is to be
 * credible and send hospital visitors to the Flowtra Healthcare product site.
 */
import type { SiteConfig } from "../_lib/site-config";
import { Screenshot, SectionHead, SiteFooter, SiteHeader } from "./SiteChrome";

const NAV = [
  { label: "Product", href: "#product" },
  { label: "How we build", href: "#principles" },
  { label: "Contact", href: "#contact" },
];

export function CompanySite({ config }: { config: SiteConfig }) {
  return (
    <div className="site-shell">
      <SiteHeader
        experience="company"
        nav={NAV}
        cta={{ label: "Flowtra Healthcare", href: config.healthcareUrl }}
      />

      <main id="top">
        <section className="hero">
          <div className="container hero-single">
            <p className="eyebrow">Flowtra Intelligence</p>
            <h1>Software for hospital revenue and operations.</h1>
            <p className="hero-text">
              Flowtra Intelligence builds Flowtra Healthcare for Indian private hospitals that
              treat insured patients. It follows every insured claim until the money arrives, and runs
              the hospital&apos;s front office, wards and billing on the same record.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href={config.healthcareUrl}>
                Visit Flowtra Healthcare
              </a>
              <a className="button button-secondary" href="#contact">
                Contact us
              </a>
            </div>
          </div>
        </section>

        <section id="product" className="section section-tint">
          <div className="container product-card">
            <div>
              <p className="micro-label">Our product</p>
              <h2>Flowtra Healthcare</h2>
              <ul className="checklist">
                <li>
                  <strong>Revenue Intelligence:</strong> claims, pre-auth, queries and revenue control
                  for the insurance desk, with the IHX work done by a Flowtra desktop and submitted by
                  a person.
                </li>
                <li>
                  <strong>Flowtra HIS:</strong> registration, OPD, admission, wards, billing and
                  discharge, with the claim on the same record.
                </li>
                <li>
                  <strong>Alongside your own HIS:</strong> Revenue Intelligence working from what your
                  HIS already exports.
                </li>
              </ul>
              <div className="hero-actions">
                <a className="button button-primary" href={config.healthcareUrl}>
                  See what it does
                </a>
              </div>
            </div>
            <Screenshot
              src="/screens/v2/ri_revenue_board.png"
              width={1046}
              height={668}
              alt="The Flowtra Healthcare revenue board: insured stays with the amount at risk for each, and tiles for financial conflicts and stale sources."
              caption="The revenue board on our demo hospital. Patients and amounts are invented."
            />
          </div>
        </section>

        <section id="principles" className="section">
          <div className="container">
            <SectionHead eyebrow="How we build" title="Records and money that agree, and people who stay in control." />
            <div className="card-grid card-grid-3">
              <article className="card">
                <h3>One database per customer</h3>
                <p>
                  Each hospital&apos;s data sits in its own database on Microsoft Azure in India, never
                  mixed with another&apos;s.
                </p>
              </article>
              <article className="card">
                <h3>A person decides</h3>
                <p>
                  AI helps read documents and mail; a person confirms every suggestion and presses
                  submit. Nothing goes to an insurer on its own.
                </p>
              </article>
              <article className="card">
                <h3>Every amount traceable</h3>
                <p>
                  Every figure traces to the source it came from. Bills are never edited; corrections
                  are new, numbered documents.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="container contact-panel">
            <div>
              <p className="eyebrow">Contact</p>
              <h2>Talk to us.</h2>
              <p>Product conversations, pilots and partnerships.</p>
            </div>
            <div className="contact-box">
              <a className="button button-primary" href={`mailto:${config.contact.email}`}>
                {config.contact.email}
              </a>
              {config.contact.phone && config.contact.phoneHref ? (
                <p>
                  <a href={config.contact.phoneHref}>{config.contact.phone}</a>
                </p>
              ) : null}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter
        experience="company"
        siblingSite={{ label: "Flowtra Healthcare", href: config.healthcareUrl }}
      />
    </div>
  );
}
