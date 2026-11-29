/**
 * healthcare.flowtraintelligence.com: the product site for Flowtra Healthcare.
 *
 * Copy follows the approved offerings deck (_claude-handoff/marketing/DECK-CONTENT.md,
 * slides 1-15). Claim only what is live; when the deck changes, change this file with it.
 * Product stills are the privacy-cleared set in public/screens/v2 (invented patients).
 */
import type { ReactNode } from "react";
import type { SiteConfig } from "../_lib/site-config";
import { Screenshot, SectionHead, SiteFooter, SiteHeader } from "./SiteChrome";

const NAV = [
  { label: "Ways to start", href: "#start" },
  { label: "Revenue Intelligence", href: "#revenue-intelligence" },
  { label: "HIS", href: "#his" },
  { label: "Discharge", href: "#discharge" },
  { label: "Data and privacy", href: "#data" },
  { label: "Getting started", href: "#getting-started" },
];

function Checklist({ items }: { items: ReactNode[] }) {
  return (
    <ul className="checklist">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

/** A left-to-right flow of labelled steps; wraps to a vertical list on small screens. */
function FlowSteps({ steps, label }: { steps: { title: string; detail?: string }[]; label: string }) {
  return (
    <ol className="flow-steps" aria-label={label}>
      {steps.map((step) => (
        <li key={step.title}>
          <strong>{step.title}</strong>
          {step.detail ? <span>{step.detail}</span> : null}
        </li>
      ))}
    </ol>
  );
}

function Hero({ config }: { config: SiteConfig }) {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Flowtra Healthcare</p>
          <h1>Revenue and operations for hospitals that treat insured patients.</h1>
          <p className="hero-text">
            Flowtra follows every insured claim until the money arrives. For hospitals that want
            it, Flowtra HIS also runs registration, OPD, wards and billing on the same record, so
            the admission, the bill and the claim are one story.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href={config.contact.bookDemoHref}>
              Book a demo
            </a>
            {config.demoUrl ? (
              <a
                className="button button-secondary"
                href={config.demoUrl}
                target="_blank"
                rel="noreferrer"
              >
                Try the live demo
              </a>
            ) : (
              <a className="button button-secondary" href="#start">
                Three ways to start
              </a>
            )}
          </div>
        </div>

        <aside className="problem-card" aria-labelledby="problem-title">
          <p className="eyebrow">The problem</p>
          <h2 id="problem-title">Cash stuck in insured claims</h2>
          <Checklist
            items={[
              "Approvals come in lower than the bill; deductions go unexplained.",
              "TPA queries wait for an answer while the documents sit in another system.",
              "A rejection arrives weeks later; approved money is not followed until someone notices.",
              "The insurance desk works across IHX, TPA mails, the HIS and spreadsheets. Nobody sees the whole picture.",
              "At discharge, the patient waits on the final approval, the bill and the summary, and nobody knows which one is holding things up.",
            ]}
          />
        </aside>
      </div>

      <div className="container hero-shot">
        <Screenshot
          src="/screens/v2/ri_home_needs_attention.png"
          width={1046}
          height={658}
          priority
          alt="Flowtra insurance desk home: a 'needs attention' list of high-priority claims above tiles for active cases, urgent queries, denial warnings and the amount still stuck with payers."
          caption="The insurance desk home on our demo hospital. Patients and amounts are invented."
        />
      </div>
    </section>
  );
}

function WaysToStart({ config }: { config: SiteConfig }) {
  const offers = [
    {
      name: "Revenue Intelligence (RI)",
      tag: "Start here",
      forWho: "Any hospital with insured patients",
      runs: "Flowtra desktop at the hospital + web",
      his: "Unchanged",
    },
    {
      name: "Flowtra HIS + RI",
      forWho: "Hospitals ready to move registration, OP, IP and billing",
      runs: "Web (browser, phone for ward and housekeeping) + desktop",
      his: "Flowtra is your HIS",
    },
    {
      name: "RI alongside your own HIS",
      forWho: "Hospitals happy with their current HIS",
      runs: "Your HIS + Flowtra desktop + web",
      his: "Stays the system of record",
    },
  ];

  return (
    <section id="start" className="section section-tint">
      <div className="container">
        <SectionHead eyebrow="Three ways to start" title="Start with the claims; move the whole hospital when you are ready.">
          <p>
            Revenue Intelligence is in every offering: the Flowtra desktop does the IHX and payer-mail
            reading, and the web gives the insurance desk one list. Add our HIS so the admission, the
            bill and the claim sit on one record, or keep your own HIS and let Flowtra work beside it.
            No custom code is written for any hospital.
          </p>
        </SectionHead>

        <div className="offer-grid">
          {offers.map((offer) => (
            <article key={offer.name} className={`card offer-card${offer.tag ? " offer-featured" : ""}`}>
              {offer.tag ? <span className="badge">{offer.tag}</span> : null}
              <h3>{offer.name}</h3>
              <dl>
                <dt>For</dt>
                <dd>{offer.forWho}</dd>
                <dt>What runs</dt>
                <dd>{offer.runs}</dd>
                <dt>Your HIS</dt>
                <dd>{offer.his}</dd>
              </dl>
            </article>
          ))}
        </div>

        <p className="pricing-line">
          Pricing on request. <a href={config.contact.bookDemoHref}>Book a demo</a> and we will
          quote for your hospital.
        </p>
      </div>
    </section>
  );
}

function FeatureRow({
  eyebrow,
  title,
  children,
  shot,
  reverse = false,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
  shot?: ReactNode;
  reverse?: boolean;
}) {
  return (
    <article className={`feature-row${reverse ? " feature-row-reverse" : ""}${shot ? "" : " feature-row-text"}`}>
      <div className="feature-copy">
        <p className="micro-label">{eyebrow}</p>
        <h3>{title}</h3>
        {children}
      </div>
      {shot ? <div className="feature-visual">{shot}</div> : null}
    </article>
  );
}

function RevenueIntelligence() {
  return (
    <section id="revenue-intelligence" className="section">
      <div className="container">
        <SectionHead eyebrow="Revenue Intelligence" title="One list for the insurance desk, from pre-auth to the bank credit.">
          <p>
            The claim list is built from what the Flowtra desktop reads on IHX and in the payer
            mailbox. The desk opens Flowtra and sees what to do first, not a report.
          </p>
        </SectionHead>

        <div className="feature-stack">
          <FeatureRow
            eyebrow="What the desk sees each day"
            title="Money at risk first, most serious at the top."
          >
            <Checklist
              items={[
                <><strong>Needs attention first:</strong> claims and payer mails where money is at risk.</>,
                <><strong>The day in numbers:</strong> active cases, urgent queries, denial warnings and the amount still stuck with payers.</>,
                <><strong>Claims:</strong> every insured claim in one list, each with its story in plain words: where it stands, the amount at risk, how long it has waited and the next step.</>,
                <><strong>Work:</strong> one ranked queue of what needs a person; each item opens where the work is done.</>,
              ]}
            />
          </FeatureRow>

          <FeatureRow
            reverse
            eyebrow="Pre-auth and queries"
            title="Gaps found before the pre-auth goes, not after the query comes back."
            shot={
              <Screenshot
                src="/screens/v2/ri_case_file.png"
                width={1046}
                height={668}
                alt="A case file with Pre-auth, Enhancement, Query reply and Claim steps, and a to-do list split into 'Fix before submitting' and 'Likely insurer query'."
              />
            }
          >
            <p>
              Each insured admission has a case file: patient, policy, admission, diagnosis, doctor,
              estimate and documents. Flowtra checks it against what the step needs (pre-auth,
              enhancement, query reply or claim) and sorts the gaps into <strong>fix before
              submitting</strong>, <strong>likely insurer query</strong> and <strong>more
              coverage</strong>.
            </p>
            <Checklist
              items={[
                "Every field shows where its value came from, and Flowtra records who changed it.",
                "Every insurer and TPA mail lands in one inbox, linked to its patient and claim.",
                "Write the reply, attach documents from the patient's record and save it as a draft. A supervisor approves web replies before anything is drafted for the payer.",
              ]}
            />
          </FeatureRow>

          <FeatureRow
            eyebrow="The revenue board"
            title="Every rupee traced to its source."
            shot={
              <Screenshot
                src="/screens/v2/ri_revenue_board.png"
                width={1046}
                height={668}
                alt="Revenue Episodes board with tiles for episodes, visible amount at risk, financial conflicts and stale sources, and a list of insured stays with the amount at risk for each."
              />
            }
          >
            <Checklist
              items={[
                <><strong>Revenue Episodes</strong> join every source about one insured stay into one story: the IHX claim, the billing record and the payer&apos;s mail.</>,
                <>When the sources disagree, Flowtra flags a <strong>data issue</strong> for review instead of quietly picking one.</>,
                <>Sources not read recently are marked <strong>stale</strong>, not trusted.</>,
                "Each stay shows what is pending and the next safe step, for example tracking the remittance until the bank credit is confirmed.",
                <><strong>Finance</strong> and <strong>Insights</strong> roll the same data up for the CFO and owner: claimed, approved, settled, receivables by age and by payer, and where money is blocked.</>,
              ]}
            />
          </FeatureRow>
        </div>
      </div>
    </section>
  );
}

function DesktopSection() {
  return (
    <section id="desktop" className="section section-tint">
      <div className="container">
        <SectionHead eyebrow="The Flowtra desktop" title="The desktop does the IHX work. Your staff check and submit.">
          <p>
            We automate the typing, not the decision. A Flowtra desktop at the hospital, signed in to
            IHX, reads claim statuses and the payer mailbox for you, and prepares drafts. A person
            always presses submit, and the record shows who did.
          </p>
        </SectionHead>

        <FlowSteps
          label="How a pre-auth reaches the insurer"
          steps={[
            { title: "Web", detail: "The desk prepares the pre-auth or query reply." },
            { title: "Flowtra desktop", detail: "Fills the IHX form and saves it as a draft." },
            { title: "Your staff", detail: "Check the draft and submit it." },
            { title: "Back in Flowtra", detail: "The status is read back onto the claim." },
          ]}
        />

        <FeatureRow
          eyebrow="Drafts, never sends"
          title="Nothing goes to the insurer on its own."
          shot={
            <Screenshot
              src="/screens/v2/ri_preauth_save_draft.png"
              width={1110}
              height={688}
              alt="The 'Prepare IHX draft' dialog, step 4 of 4: 'Save the draft'. It says nothing is sent to the insurer; you check the draft on IHX and submit it there."
            />
          }
        >
          <Checklist
            items={[
              <><strong>Pre-auth:</strong> the desk prepares it on the web; the desktop fills the IHX pre-auth form and saves it there as a draft.</>,
              <><strong>Query replies:</strong> the desktop saves the reply as a draft in Gmail or on IHX.</>,
              <><strong>Your staff check the draft and submit it.</strong></>,
              <><strong>Automation health</strong> shows the supervisor whether each robot is running, waiting or needs attention. If the desktop is off or the session drops, the work waits in a queue.</>,
            ]}
          />
        </FeatureRow>
      </div>
    </section>
  );
}

function HisSection() {
  return (
    <section id="his" className="section">
      <div className="container">
        <SectionHead eyebrow="Flowtra HIS" title="OP and IP on one spine, with the claim on the same record.">
          <p>
            With Flowtra HIS, the insurance desk is not re-typing what the front office already
            entered. It runs in the browser with nothing to install, and the ward and housekeeping
            work from a phone. Each desk sees only its own work: a nurse never sees bill amounts, and
            housekeeping sees beds, not patients.
          </p>
        </SectionHead>

        <div className="spine">
          <FlowSteps
            label="Patient journey in Flowtra HIS"
            steps={[
              { title: "Registration" },
              { title: "OPD" },
              { title: "Admission" },
              { title: "Bed and ward" },
              { title: "Bills" },
              { title: "Discharge" },
              { title: "Claim" },
            ]}
          />
          <p className="spine-rail">Revenue Intelligence runs underneath the whole stay</p>
        </div>

        <div className="card-grid card-grid-2">
          <article className="card">
            <h3>OP</h3>
            <p>
              Registration with a duplicate check (one patient, one UHID), booking, consultation, lab
              orders, and collection by cash, UPI or card.
            </p>
          </article>
          <article className="card">
            <h3>IP</h3>
            <p>
              Admission order, bed, ward, deposits, interim bill, final bill, settlement and
              discharge. Emergency admissions, bed transfers, change of consultant and LAMA are
              covered, and housekeeping works on a phone.
            </p>
          </article>
          <article className="card">
            <h3>Insured and corporate stays</h3>
            <p>
              Coverage recorded at admission. The room-rent limit and co-pay are visible before a bed
              is given, and the payer share and patient share are worked out from the approval.
            </p>
          </article>
          <article className="card">
            <h3>Clinical</h3>
            <p>
              The doctor&apos;s day, ward rounds and orders, and a discharge summary signed by the
              treating consultant. Later changes go only through a signed addendum.
            </p>
          </article>
        </div>

        <div className="wide-shot">
          <Screenshot
            src="/screens/v2/his_ch09_admission_lanes.png"
            width={1046}
            height={308}
            alt="An admission in progress: lanes for bed, room ready, ward, money and transport, each showing its status and time."
            caption="An admission moving through bed, housekeeping, ward, money and transport."
          />
        </div>

        <p className="note">
          <strong>Not in this version:</strong>{" "}discounts and waivers, taxable services, ABHA, and
          government scheme billing until the scheme&apos;s rates are loaded. We say so up front.
        </p>
      </div>
    </section>
  );
}

function DischargeSection() {
  return (
    <section id="discharge" className="section section-tint">
      <div className="container">
        <SectionHead eyebrow="Discharge readiness" title="From the fit mark, everyone sees what still holds the patient.">
          <p>
            A family waiting till evening for an approval costs the hospital its reputation and a bed.
            Flowtra shows exactly what is holding the patient and whose move it is.
          </p>
        </SectionHead>

        <div className="discharge-grid">
          <div className="clock-card">
            <p className="clock-figure">
              3 <span>hours</span>
            </p>
            <p>
              IRDAI: the insurer must grant final authorisation within 3 hours of the hospital&apos;s
              discharge request; charges beyond that are borne by the insurer (Master Circular on
              Health Insurance Business, 29 May 2024).
            </p>
          </div>

          <div>
            <Checklist
              items={[
                <><strong>&ldquo;Before the patient leaves&rdquo;:</strong> once the doctor marks the patient fit, every desk sees what still stands (summary not signed, final bill not issued, dues, the insurer&apos;s final approval) and who clears each one.</>,
                <>Each item drops off as it is done, until the list reads &ldquo;Nothing on this list holds the patient back&rdquo;.</>,
                <>When IHX shows that a final approval has been requested, the insurance desk gets one task to chase the insurer, timed against IRDAI&apos;s 3-hour window.</>,
                "A supervisor can override a money hold with a reason, and the override shows on the owner's day.",
              ]}
            />
            <p className="note">
              The 3-hour task runs from what the Flowtra desktop reads on IHX, so it works for
              hospitals on their own HIS too. The readiness list is part of Flowtra HIS.
            </p>
          </div>
        </div>

        <div className="wide-shot">
          <Screenshot
            src="/screens/v2/his_ch23_before_patient_leaves.png"
            width={1046}
            height={621}
            alt="A patient's stay page after the fit mark: three items before the patient leaves (discharge summary, final bill, insurer's final approval), each naming the desk that clears it."
          />
        </div>
      </div>
    </section>
  );
}

function OwnerControls() {
  return (
    <section id="control" className="section">
      <div className="container">
        <SectionHead eyebrow="Control for the owner" title="One page each morning shows what was reversed, who asked and who approved.">
          <p>
            Small hospitals often have one supervisor, so the default is lenient but visible: nothing
            is blocked, and everything is flagged. A hospital with two or more supervisors can switch
            to by the book.
          </p>
        </SectionHead>

        <FeatureRow
          eyebrow="The owner's day"
          title="Money is exact to the paisa, and the ledger only grows."
          shot={
            <Screenshot
              src="/screens/v2/his_ch20_owners_day.png"
              width={1078}
              height={678}
              alt="The owner's day page: days not yet reviewed, items that involve the reviewer, money reversed or gaps in control, and UPI payments by cashier."
            />
          }
        >
          <Checklist
            items={[
              <><strong>One person asks, another approves:</strong> credit notes, debit notes, same-day cancellations and deposit refunds.</>,
              <><strong>A bill is never edited or deleted.</strong> Mistakes are put right by a new numbered document.</>,
              <><strong>Cashier sessions:</strong> every rupee goes through a named person&apos;s drawer, counted at close; shortfalls carry a reason.</>,
              <><strong>The owner&apos;s day:</strong> money reversed, overrides, self-approvals, drawers short or left open, UPI by cashier, charges still unbilled, and whether the ledger agrees with the receipts.</>,
              <><strong>Lenient or by the book, set per hospital:</strong> lenient lets an involved supervisor approve with a reason that is flagged; by the book requires someone else.</>,
            ]}
          />
        </FeatureRow>
      </div>
    </section>
  );
}

function OwnHisSection() {
  return (
    <section id="own-his" className="section section-tint">
      <div className="container">
        <SectionHead eyebrow="Works alongside your own HIS" title="You don't have to change your HIS.">
          <p>
            Your HIS stays the system of record, and your front office keeps working in it. Flowtra
            works from what your HIS already exports, mapped once at onboarding.
          </p>
        </SectionHead>

        <FlowSteps
          label="How Flowtra works beside your HIS"
          steps={[
            { title: "Your HIS", detail: "Exports admission and bill files." },
            { title: "Flowtra desktop", detail: "Imports them, and also reads IHX and payer mail." },
            { title: "Flowtra web", detail: "Claims, queries, case files and the revenue board." },
          ]}
        />

        <Checklist
          items={[
            "The Flowtra desktop imports your HIS's admission and bill files, with a column map set once at onboarding.",
            "You get the claims list, queries, case files, pre-auth drafting, the revenue board and the IRDAI 3-hour task, as in Revenue Intelligence.",
            "No custom code, and no vendor-specific integration: the same product for every hospital.",
          ]}
        />
      </div>
    </section>
  );
}

function DataPrivacy() {
  const points = [
    {
      title: "One database per hospital",
      body: "Your data is never mixed with another hospital's.",
    },
    {
      title: "Hosted in India",
      body: "On Microsoft Azure, in the Central India region.",
    },
    {
      title: "Aadhaar",
      body: "Stored encrypted and shown masked. A full view needs a logged “Show full Aadhaar” that appears on the owner's day. Aadhaar is never sent to an AI model, and replies containing an Aadhaar number are refused.",
    },
    {
      title: "One account per person",
      body: "No shared logins. Every registration, collection, approval, download and print is recorded under a name.",
    },
    {
      title: "AI-assisted document and mail reading",
      body: "Aadhaar is masked before any AI step, ID cards are kept out, and a person confirms every suggestion. Flowtra doesn't change a bill or a claim amount on its own.",
    },
  ];

  return (
    <section id="data" className="section">
      <div className="container">
        <SectionHead eyebrow="Data and privacy" title="Your hospital's data stays your hospital's.">
          <p>
            Access is per person and per desk. Read our <a href="/privacy">privacy policy</a> for the
            detail.
          </p>
        </SectionHead>

        <div className="card-grid privacy-grid">
          {points.map((point) => (
            <article key={point.title} className="card">
              <h3>{point.title}</h3>
              <p>{point.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function GettingStarted() {
  return (
    <section id="getting-started" className="section section-tint">
      <div className="container">
        <SectionHead eyebrow="Getting started" title="About 4 weeks from contract to go-live.">
          <p>
            Every setting starts from a researched default; we only ask where your hospital differs.
          </p>
        </SectionHead>

        <FlowSteps
          label="The four-week plan"
          steps={[
            { title: "1. Set-up", detail: "Your hospital created in Flowtra; defaults confirmed from your answers." },
            { title: "2. Desktop install", detail: "On the insurance desk PCs." },
            { title: "3. IHX and mailbox", detail: "IHX sign-in and the payer mailbox connected." },
            { title: "4. Data import", detail: "Tariff books, plus HIS masters and rate card, or your HIS's column map." },
            { title: "5. Training and go-live", detail: "Each desk trained; HIS desks run the downtime drill." },
          ]}
        />

        <div className="card-grid card-grid-2">
          <article className="card">
            <h3>What Flowtra&apos;s team does</h3>
            <Checklist
              items={[
                "Creates your hospital in Flowtra, with its own database, and switches on the parts you use.",
                "Sets your number series, bill heading, control level, deposit rule and room-day rule from your answers.",
                "Installs the Flowtra desktop on the insurance desk PCs and connects IHX and the payer mailbox.",
                "Gives your administrator the first supervisor's sign-in code, in person or by phone.",
              ]}
            />
          </article>
          <article className="card">
            <h3>What we need from your hospital</h3>
            <Checklist
              items={[
                <><strong>RI:</strong> your tariff books and package rules, so bills and approvals can be checked against them.</>,
                <><strong>HIS:</strong> your logo, paper and printers, GST status, registration numbers, UPI QR to the hospital&apos;s own account, staff and desks, doctors, wards and beds, and the rate card (import, check, sign off).</>,
                <><strong>Own HIS:</strong> one sample of your admission and bill exports, to set the column map.</>,
                <><strong>Before day one:</strong> a 4G backup line, a UPS, and a 15-minute downtime drill with the paper book.</>,
              ]}
            />
          </article>
        </div>
      </div>
    </section>
  );
}

function Videos({ config }: { config: SiteConfig }) {
  return (
    <section id="videos" className="section">
      <div className="container">
        <SectionHead eyebrow="Videos" title="See it working.">
          {config.videos.length === 0 ? (
            <p>
              Watch a walkthrough: <a href={config.contact.walkthroughHref}>ask us</a> and we will
              send the short videos.
            </p>
          ) : (
            <p>Short walkthroughs recorded on our demo hospital, with invented patients.</p>
          )}
        </SectionHead>

        {config.videos.length > 0 ? (
          <div className="card-grid card-grid-2">
            {config.videos.map((video) => (
              <a key={video.url} className="card video-card" href={video.url} target="_blank" rel="noreferrer">
                <span className="video-play" aria-hidden="true">
                  ▶
                </span>
                <span>
                  <strong>{video.title}</strong>
                  <span>{video.summary}</span>
                </span>
              </a>
            ))}
          </div>
        ) : null}

        <div className="coming-next">
          <h3>Coming next</h3>
          <div className="card-grid card-grid-2">
            <article className="card">
              <h4>Ask Flowtra</h4>
              <p>
                A case-aware assistant: ask about a patient&apos;s stay, claim, payer mails and
                pending steps, and get answers from what is already in your hospital&apos;s Flowtra.
              </p>
            </article>
            <article className="card">
              <h4>Billing reconciliation</h4>
              <p>
                The final bill, the insurer&apos;s approval and the settlement compared for each stay,
                with every difference shown.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact({ config }: { config: SiteConfig }) {
  const { contact } = config;
  return (
    <section id="contact" className="section section-flush-top">
      <div className="container contact-panel">
        <div>
          <p className="eyebrow">Next steps</p>
          <h2>Judge Flowtra on your own claims.</h2>
          <ol className="next-steps">
            <li>
              <strong>A 30-minute demo</strong> on our demo hospital, with made-up patients and claims.
            </li>
            <li>
              <strong>A pilot of Revenue Intelligence on your own insured claims:</strong> we install
              the desktop at your insurance desk and run it on your claims.
            </li>
            <li>
              If the whole-hospital system fits, we plan the HIS move with you, desk by desk.
            </li>
          </ol>
        </div>

        <div className="contact-box">
          <a className="button button-primary" href={contact.bookDemoHref}>
            Book a demo
          </a>
          {config.demoUrl ? (
            <a className="button button-secondary" href={config.demoUrl} target="_blank" rel="noreferrer">
              Try the live demo
            </a>
          ) : null}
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
          <p className="note">Pricing on request.</p>
        </div>
      </div>
    </section>
  );
}

export function HealthcareSite({ config }: { config: SiteConfig }) {
  return (
    <div className="site-shell">
      <SiteHeader experience="healthcare" nav={NAV} cta={{ label: "Book a demo", href: config.contact.bookDemoHref }} />
      <main id="top">
        <Hero config={config} />
        <WaysToStart config={config} />
        <RevenueIntelligence />
        <DesktopSection />
        <HisSection />
        <DischargeSection />
        <OwnerControls />
        <OwnHisSection />
        <DataPrivacy />
        <GettingStarted />
        <Videos config={config} />
        <Contact config={config} />
      </main>
      <SiteFooter experience="healthcare" siblingSite={{ label: "Flowtra Intelligence", href: config.companyUrl }} />
    </div>
  );
}
