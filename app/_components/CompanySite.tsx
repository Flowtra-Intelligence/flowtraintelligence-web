/**
 * flowtraintelligence.com: the company site. It answers who we are, why we exist and
 * why a hospital can trust us, then sends visitors to the Flowtra Healthcare site.
 */
import { SCREENS } from "../_lib/screens";
import type { SiteConfig } from "../_lib/site-config";
import { DarkHero, Screenshot, SectionHead, SiteFooter, SiteHeader } from "./SiteChrome";

const NAV = [
  { label: "Why Flowtra", href: "#why" },
  { label: "What we believe", href: "#believe" },
  { label: "Product", href: "#product" },
  { label: "Contact", href: "#contact" },
];

const PROOF = [
  { title: "Your Insurance Revenue Recovery Assessment within days", body: "Free, from a 60-day pilot on your own claims." },
  { title: "Hosted in India", body: "One database per hospital, on Microsoft Azure." },
  { title: "A person always submits", body: "Flowtra prepares; your staff check and send." },
  { title: "Beside your Hospital HIS", body: "No custom code; your Hospital HIS is not touched." },
];

const BELIEFS = [
  {
    title: "Records and money that agree",
    body: "The admission, the bill and the claim are one record. A bill is never edited; a correction is a new, numbered document, and the ledger only grows.",
  },
  {
    title: "A person decides",
    body: "Software reads the portal and the mail and prepares the work. A person confirms every AI suggestion and presses submit. Nothing goes to an insurer on its own.",
  },
  {
    title: "Every amount traceable",
    body: "On the revenue board, every amount traces to the source it came from and when it was read. Where two sources disagree, you see both, not a tidy number that hides the gap. “Paid” is what the payer reports; we do not read your bank.",
  },
];

function Founder({ founder }: { founder: NonNullable<SiteConfig["founder"]> }) {
  return (
    <aside className="founder card reveal" aria-label="Founder">
      <p className="micro-label">Founder</p>
      <p className="founder-name">{founder.name}</p>
      {founder.title ? <p className="founder-title">{founder.title}</p> : null}
      {founder.note ? <p className="founder-note">{founder.note}</p> : null}
    </aside>
  );
}

export function CompanySite({ config }: { config: SiteConfig }) {
  const { contact } = config;
  return (
    <div className="site-shell">
      <SiteHeader experience="company" nav={NAV} cta={{ label: "Book a demo", href: contact.bookDemoHref }} />

      <main id="top">
        <DarkHero
          eyebrow="Software for Indian private hospitals"
          title="Hospitals get paid."
          accent="Patients go home on time."
          lead={
            <p>
              Flowtra Healthcare follows every insured rupee from pre-auth to payment, times the
              final approval against the IRDAI 3-hour rule, and, for hospitals that want it, runs
              the hospital on one record.
            </p>
          }
          primary={{ label: "Book a demo", href: contact.bookDemoHref }}
          secondary={{ label: "See Flowtra Healthcare", href: config.healthcareUrl }}
          main={SCREENS.deskAttention}
          overlay={SCREENS.readinessList}
        />

        <section className="proof-strip" aria-label="Why hospitals trust Flowtra">
          <div className="container proof-grid">
            {PROOF.map((item) => (
              <div key={item.title} className="card proof-card reveal">
                <strong>{item.title}</strong>
                <span>{item.body}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="why" className="section">
          <div className={`container why-grid${config.founder ? "" : " why-grid-single"}`}>
            <div className="reveal">
              <p className="eyebrow">Why we exist</p>
              <h2>Money and discharge are where a hospital&apos;s day goes wrong.</h2>
              <div className="prose">
                <p>
                  For an Indian private hospital, a large part of the bill is paid by insurers and
                  TPAs, and much of it waits there. Approvals come in below the bill, deductions go
                  unexplained, and claims the payer has settled sit with no word of payment. Each
                  gap is small on one claim, and nobody adds them up.
                </p>
                <p>
                  The same gap shows at discharge. The patient is clinically ready to go home, but
                  the insurance file is not financially ready: the final approval, the bill and the
                  summary are each waiting on a different desk, and the family waits with them.
                </p>
                <p>
                  We build software a hospital can count on for both: it does the repetitive portal
                  and mail work, shows each desk what to do next, and leaves every decision with a
                  person.
                </p>
              </div>
            </div>
            {config.founder ? <Founder founder={config.founder} /> : null}
          </div>
        </section>

        <section id="believe" className="section section-tint">
          <div className="container">
            <SectionHead eyebrow="What we believe" title="Three rules every Flowtra screen follows." />
            <ol className="belief-list">
              {BELIEFS.map((belief, index) => (
                <li key={belief.title} className="belief reveal">
                  <span className="belief-number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{belief.title}</h3>
                  <p>{belief.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="product" className="section">
          <div className="container product-card card">
            <div className="reveal">
              <p className="micro-label">Our product</p>
              <h2>Flowtra Healthcare</h2>
              <ul className="checklist">
                <li>
                  <strong>Revenue Intelligence:</strong> claims, pre-auth, queries and revenue control
                  for the insurance desk, with the payer portal work done by a Flowtra desktop and
                  submitted by a person.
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
                  See Flowtra Healthcare
                </a>
              </div>
            </div>
            <Screenshot
              screen={SCREENS.claims}
              caption="The claims list on our demo hospital. Amounts are invented."
            />
          </div>
        </section>

        <section id="contact" className="section section-flush-top">
          <div className="container contact-panel reveal">
            <div>
              <p className="eyebrow">Contact</p>
              <h2>Talk to us.</h2>
              <p>
                Your Insurance Revenue Recovery Assessment within days, free, in a 60-day pilot on your own insured
                claims, or a 30-minute demo on our demo hospital first.
              </p>
            </div>
            <div className="contact-box">
              <a className="button button-primary" href={contact.bookDemoHref}>
                Book a demo
              </a>
              <p>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </p>
              {contact.phone && contact.phoneHref ? (
                <p>
                  <a href={contact.phoneHref}>{contact.phone}</a>
                  {contact.whatsappHref ? (
                    <>
                      {" · "}
                      <a href={contact.whatsappHref} target="_blank" rel="noreferrer">
                        WhatsApp
                      </a>
                    </>
                  ) : null}
                </p>
              ) : null}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter experience="company" siblingSite={{ label: "Flowtra Healthcare", href: config.healthcareUrl }} />
    </div>
  );
}
