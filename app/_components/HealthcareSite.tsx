/**
 * healthcare.flowtraintelligence.com: the product site for Flowtra Healthcare.
 *
 * Copy follows the published sales deck: the free offer is the "Insurance Revenue Recovery
 * Assessment" (owner, 3 Dec 2026; it replaced "stuck-money report"), assessment first and the
 * pilot after. Claim only what is live; when the deck changes, change this file with it.
 * The managed insurance desk (owner, 12 Dec 2026) is a service for smaller hospitals: our
 * insurance specialist runs the desk remotely on Flowtra and, under the hospital's written
 * authorisation, submits to payers. Everywhere else "your staff submit" describes the software.
 * Honesty rules the deck sets and this page keeps:
 * - "Paid" is what the payer reports (advice, UTR, mail). Flowtra does not read the bank;
 *   never say "bank credit" or "money in your bank". Bank matching is not on this page.
 * - No statistics, customer names, quotes or results, and no prices ("pricing on request").
 * - "Payer" and "payer portal", not a portal vendor's name; "Hospital HIS" for theirs.
 * - Roadmap items appear only in the "What pilot hospitals get next" block in Videos, which
 *   sits below the line "Everything above is live today". Its wording is positive (owner,
 *   8 Dec 2026: no "not built" / "not available"), but nothing in it is described as live.
 *   The "Where we are going" block under the outcomes is aims only: no named future
 *   features and no dates.
 * Product images come from app/_lib/screens.ts (demo captures and cleared HIS stills).
 */
import type { ReactNode } from "react";
import { SCREENS } from "../_lib/screens";
import type { SiteConfig } from "../_lib/site-config";
import { DarkHero, Screenshot, SectionHead, SiteFooter, SiteHeader } from "./SiteChrome";

const NAV = [
  { label: "Watch", href: "#watch" },
  { label: "Assessment", href: "#pilot" },
  { label: "Ways to start", href: "#start" },
  { label: "Revenue Intelligence", href: "#revenue-intelligence" },
  { label: "HIS", href: "#his" },
  { label: "Discharge", href: "#discharge" },
  { label: "Data and privacy", href: "#data" },
];

/** The deck's "Future enhancements" slide, shown as what pilot hospitals get next. Never described as live. */
const ROADMAP = [
  {
    title: "Ask Flowtra",
    body: "Ask about a case file in plain words, such as where it stands or what is holding it, and get an answer that cites the payer portal page, mail or document it came from, within your own permissions.",
  },
  {
    title: "Learning your hospital",
    body: "Flowtra learns from your team's corrections and your payers' patterns, and gets sharper at your hospital's work the longer you use it.",
  },
  {
    title: "De-identified learning across hospitals",
    body: "A shared model that learns only de-identified patterns, such as how a payer behaves or why queries are raised. Never patient records, and only with the hospital's consent.",
  },
  {
    title: "Source agreement on every figure",
    body: "Every figure marked: sources agree, sources conflict, or one source only.",
  },
];

/**
 * The four outcomes, in the owner-reviewer's wording (2 Dec 2026). Each detail repeats a claim
 * this page already makes in its own section; add nothing here that the section does not say.
 */
const OUTCOMES = [
  {
    title: "Insured money followed to payment",
    body: "Claimed, approved, settled and paid on every insured claim, read from your payer portals and payer mail.",
  },
  {
    title: "Discharge approvals watched against the 3-hour clock",
    body: "When the payer portal shows a final approval requested, the insurance desk gets one task, timed against IRDAI's 3-hour window.",
  },
  {
    title: "Less reading and re-typing at the desk",
    body: "Flowtra reads payer mail and documents and drafts; a person confirms every suggestion and always submits.",
  },
  {
    title: "Every desk on the same case",
    body: "Each insured admission has one case file, with its documents and payer mail linked to the patient and the claim.",
  },
];

/** Direction, not product: the aims the owner-reviewer set (2 Dec 2026). Never present tense. */
const DIRECTION_AIMS = [
  "No insured rupee lost track of",
  "No discharge held by paperwork",
  "Desks working from one case",
  "Intelligence that learns your hospital",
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
    <DarkHero
      eyebrow="Flowtra Healthcare · Free assessment"
      title="Free Insurance Revenue Recovery Assessment,"
      accent="within days."
      lead={
        <p>
          Every insured rupee, followed from pre-auth to payment. Within days of connecting your
          payer portals and payer mail, Flowtra reads back through their history, so you do not
          wait for new claims. Your finance head gets one page: approved but not settled, settled
          with no payment advice yet, and deductions, by payer and by age. If it shows money worth
          chasing, a free pilot follows, and the assessment is yours to keep, whatever you decide.
        </p>
      }
      primary={{ label: "Get your free assessment", href: config.contact.bookDemoHref }}
      secondary={{ label: "Try the live demo", href: config.demoUrl, newTab: true }}
      main={SCREENS.deskAttention}
      overlay={SCREENS.readinessList}
    />
  );
}

/** Under the hero: what a hospital gets today, then where the product is headed. */
function Outcomes() {
  return (
    <section id="outcomes" className="section">
      <div className="container">
        <SectionHead eyebrow="What Flowtra does" title="Four outcomes for your hospital." />

        <div className="card-grid card-grid-2">
          {OUTCOMES.map((outcome) => (
            <article key={outcome.title} className="card">
              <h3>{outcome.title}</h3>
              <p>{outcome.body}</p>
            </article>
          ))}
        </div>

        <div className="coming-next">
          <h3>Where we are going</h3>
          <article className="card">
            <h4>One record for every insured patient, from admission to payment.</h4>
            <Checklist items={DIRECTION_AIMS} />
          </article>
        </div>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section id="problem" className="section section-problem">
      <div className="container problem-grid">
        <div className="reveal">
          <p className="eyebrow">The problem</p>
          <h2>Where insured money gets stuck</h2>
          <p className="note">
            Screens on this page come from our demo hospital. Patients and amounts are invented.
          </p>
        </div>
        <div className="card reveal">
          <Checklist
            items={[
              "The claim is approved below the bill, and it is often seen at discharge, when it is late to ask for more.",
              "Deductions at settlement, with the reasons sitting on a payer portal or in a mail nobody reopens.",
              "The payer has settled the claim, but no word of payment has come. It looks closed, so nobody chases it.",
              "Payer queries wait for an answer while the documents sit in another system.",
              "The insurance desk works across payer portals, the payer mailbox, the Hospital HIS and spreadsheets. Each gap is small on one claim, and nobody adds them up per payer, every week.",
            ]}
          />
        </div>
      </div>
    </section>
  );
}

/**
 * The short video (cut from the RI overview: problem card, one claim's money, settled-not-paid,
 * finance ageing, the assessment offer) and the one-page overview. Both are recorded on the demo
 * hospital with invented patients, and both are what referrers forward.
 */
function Watch() {
  return (
    <section id="watch" className="section section-tint">
      <div className="container watch-grid">
        <div>
          <p className="eyebrow">Watch</p>
          <h2>Flowtra in a minute and a half.</h2>
          <p>
            One claim&apos;s money, a claim the payer settled with no payment yet, and where the money
            is waiting across payers. Recorded on our demo hospital, with invented patients.
          </p>
          <p>
            <a className="button button-secondary" href="/flowtra-healthcare-one-pager.pdf" download>
              Download the one-page overview (PDF)
            </a>
          </p>
        </div>
        <video
          className="watch-video"
          controls
          preload="metadata"
          playsInline
          poster="/video/flowtra-short-poster.jpg"
          src="/video/flowtra-short.mp4"
          aria-label="A short video of Flowtra Healthcare on our demo hospital"
        />
      </div>
    </section>
  );
}

/** The offer, as the deck's pilot slide states it. Never print a price here. */
function Pilot({ config }: { config: SiteConfig }) {
  return (
    <section id="pilot" className="section">
      <div className="container">
        <SectionHead eyebrow="The offer" title="The free 60-day pilot.">
          <p>
            Revenue Intelligence at your insurance desk, on your own insured claims, free for 60
            days. Your Hospital HIS is not touched. We are a new company with no customer results
            to show you, so we ask to be judged on yours.
          </p>
        </SectionHead>

        <FlowSteps
          label="The pilot, week by week"
          steps={[
            {
              title: "Within days",
              detail:
                "We connect the Flowtra desktop to your payer portals and payer mailbox, with your own staff signing in. It reads back through their history, and your finance head gets the one-page Insurance Revenue Recovery Assessment: approved but not settled, settled with no payment advice yet, and deductions, by payer and by age.",
            },
            {
              title: "Week 1",
              detail: "We agree in writing what we will measure, and record where you start.",
            },
            {
              title: "Day 60",
              detail: "You decide: continue, or stop and pay nothing.",
            },
          ]}
        />

        <p className="note">
          The assessment shows what your payers report and say. &ldquo;Paid&rdquo; means the payer
          has reported the payment (a payment advice, a UTR or a mail). Flowtra does not read your
          bank statement; it is not a bank reconciliation.
        </p>

        <p className="pricing-line">
          After the pilot: one flat monthly fee set by hospital size, with no charge per claim, per
          user or per desk. Pricing on request.{" "}
          <a href={config.contact.bookDemoHref}>Get your free assessment</a>.
        </p>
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
        <SectionHead eyebrow="Ways to start" title="Start with the claims; move the whole hospital when you are ready.">
          <p>
            Revenue Intelligence is in every offering: the Flowtra desktop reads payer portals and
            payer mail, and the web gives the insurance desk one list. Add our HIS so the admission, the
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

        <article id="managed-desk" className="card managed-desk">
          <span className="badge">For smaller hospitals</span>
          <h3>Or let us run your insurance desk.</h3>
          <p>
            An experienced hospital insurance specialist from our team runs your insurance desk
            remotely, on Flowtra. Under your written authorisation, we handle the work with your payers
            and submit it, and you see every claim in Flowtra as it moves.
          </p>
          <Checklist
            items={[
              "Pre-auths and enhancements.",
              "Payer queries, and chasing the documents they need.",
              "The insurer's final approval at discharge.",
              "Settlement follow-up until the money is paid.",
            ]}
          />
          <p className="note">It starts the same way: with your free Insurance Revenue Recovery Assessment.</p>
        </article>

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
        <SectionHead eyebrow="Revenue Intelligence" title="One claim, followed from pre-auth to payment.">
          <p>
            The claim list is built from what the Flowtra desktop reads on payer portals and in the
            payer mailbox. The desk opens Flowtra and sees what to do first, not a report.
          </p>
        </SectionHead>

        <div className="feature-stack">
          <FeatureRow
            eyebrow="What the desk sees each day"
            title="Money at risk first, most serious at the top."
            shot={<Screenshot screen={SCREENS.deskHome} />}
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
              <Screenshot screen={SCREENS.caseFile} />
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
                "Every payer mail lands in one inbox, linked to its patient and claim.",
                "Write the reply, attach documents from the patient's record and save it as a draft. A supervisor approves web replies before anything is drafted for the payer.",
              ]}
            />
          </FeatureRow>

          <FeatureRow
            eyebrow="After discharge"
            title="The Settlement card: four amounts, every gap named in rupees."
          >
            <Checklist
              items={[
                <>Each claim shows <strong>claimed, approved, settled and paid</strong> side by side, and names the gap between each pair in rupees, split by cause: not approved, denied, co-pay, discount, TDS withheld, settled but not yet paid.</>,
                <>Anything the payer did not explain reads <strong>&ldquo;Unexplained&rdquo;</strong>, so someone can decide what to contest.</>,
                <>&ldquo;Paid&rdquo; means the payer reports the payment, from a payment advice or a payer mail, with its source shown. A typed advice needs the UTR and shows who entered it. Flowtra does not read your bank account.</>,
              ]}
            />
          </FeatureRow>

          <FeatureRow
            eyebrow="Follow-up lists"
            title="Three follow-up lists, oldest money first."
          >
            <Checklist
              items={[
                <><strong>Approved, not settled:</strong> the payer approved, and nothing has moved since.</>,
                <><strong>Settled, not paid:</strong> the payer&apos;s own record says settled, but no payment has been reported. These look closed, so they are never chased.</>,
                <><strong>Recoverable:</strong> what the payer paid below its own approval, after TDS, claim by claim, with a follow-up status.</>,
                "Each list shows ageing, so the oldest money is easy to find. These lists are what the Insurance Revenue Recovery Assessment is made from.",
              ]}
            />
          </FeatureRow>

          <FeatureRow
            eyebrow="The revenue board"
            title="Every rupee traced to its source."
          >
            <Checklist
              items={[
                <><strong>Revenue Episodes</strong> join every source about one insured stay into one story: the claim on the payer portal, the billing record and the payer&apos;s mail.</>,
                <>When the sources disagree, Flowtra flags a <strong>data issue</strong> and shows both instead of quietly picking one.</>,
                <>The same claim on the payer portal and in payer mail is linked and counted once; a person can undo a wrong link.</>,
                <>Sources not read recently are marked <strong>stale</strong>, not trusted.</>,
                <><strong>Finance</strong> and <strong>Insights</strong> roll the same data up for the CFO and owner: claimed, approved, settled, receivables by age and by payer, and where money is stuck.</>,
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
        <SectionHead eyebrow="The Flowtra desktop" title="The desktop does the payer portal work. Your staff check and submit.">
          <p>
            We automate the reading and the typing, not the decision. A Flowtra desktop at the
            hospital, signed in to your payer portals by your own staff, reads claim status from the
            portals and payer mail for you, and prepares drafts. A person always presses submit, and
            the record shows who did.
          </p>
        </SectionHead>

        <FlowSteps
          label="How a pre-auth reaches the insurer"
          steps={[
            { title: "Web", detail: "The desk prepares the pre-auth or query reply." },
            { title: "Flowtra desktop", detail: "Fills the payer portal form and saves it as a draft." },
            { title: "Your staff", detail: "Check the draft and submit it." },
            { title: "Back in Flowtra", detail: "The status is read back onto the claim." },
          ]}
        />

        <FeatureRow
          eyebrow="Drafts, never sends"
          title="Nothing goes to the insurer on its own."
          shot={
            <Screenshot screen={SCREENS.preauthDraft} />
          }
        >
          <Checklist
            items={[
              <><strong>Pre-auth:</strong> the desk prepares it on the web; the desktop fills the pre-auth form on the payer portal and saves it there as a draft; your staff submit it.</>,
              <><strong>Query replies:</strong> the desktop saves the reply as a draft in payer mail or on the payer portal.</>,
              <><strong>Your staff check the draft and submit it.</strong></>,
              <><strong>Automation health</strong> shows the supervisor whether each automated task is running, waiting or needs attention. If the desktop is off or the session drops, the work waits in a queue.</>,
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
          <Screenshot screen={SCREENS.admissionLanes} caption="An admission moving through bed, housekeeping, ward, money and transport." />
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
                <>When the payer portal shows that a final approval has been requested, the insurance desk gets one task to chase the insurer, timed against IRDAI&apos;s 3-hour window.</>,
                "A supervisor can override a money hold with a reason, and the override shows on the owner's day.",
              ]}
            />
            <p className="note">
              The 3-hour task runs from what the Flowtra desktop reads on the payer portal, so it works for
              hospitals on their own Hospital HIS too. The readiness list is part of Flowtra HIS.
            </p>
          </div>
        </div>

        <div className="wide-shot">
          <Screenshot screen={SCREENS.beforePatientLeaves} />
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
            <Screenshot screen={SCREENS.ownersDay} />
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
        <SectionHead eyebrow="Works alongside your Hospital HIS" title="You don't have to change your Hospital HIS.">
          <p>
            Your Hospital HIS stays the system of record, and your front office keeps working in it. Flowtra
            works from what your Hospital HIS already exports, mapped once at onboarding.
          </p>
        </SectionHead>

        <FlowSteps
          label="How Flowtra works beside your Hospital HIS"
          steps={[
            { title: "Your Hospital HIS", detail: "Exports admission and bill files." },
            { title: "Flowtra desktop", detail: "Imports them, and also reads payer portals and payer mail." },
            { title: "Flowtra web", detail: "Claims, queries, case files and the revenue board." },
          ]}
        />

        <Checklist
          items={[
            "The Flowtra desktop imports your Hospital HIS's admission and bill files, with a column map set once at onboarding.",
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
        <SectionHead eyebrow="Getting started" title="How a hospital is set up.">
          <p>
            Every setting starts from a researched default; we only ask where your hospital differs.
          </p>
        </SectionHead>

        <FlowSteps
          label="The set-up plan"
          steps={[
            { title: "1. Set-up", detail: "Your hospital created in Flowtra; defaults confirmed from your answers." },
            { title: "2. Desktop install", detail: "On the insurance desk PCs." },
            { title: "3. Payer portals and mail", detail: "Payer portal sign-ins and the payer mailbox connected." },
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
                "Installs the Flowtra desktop on the insurance desk PCs and connects your payer portals and the payer mailbox.",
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

        {/* The deck's "Future enhancements" slide, worded positively (owner, 8 Dec 2026). Nothing here is described as live; no dates. */}
        <div className="coming-next">
          <h3>What pilot hospitals get next</h3>
          <p>Everything above is live today. Pilot hospitals get each of these first, as it arrives, and help decide the order.</p>
          <div className="card-grid card-grid-2">
            {ROADMAP.map((item) => (
              <article key={item.title} className="card">
                <h4>{item.title}</h4>
                <p>{item.body}</p>
              </article>
            ))}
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
          <h2>Your free Insurance Revenue Recovery Assessment, within days.</h2>
          <ol className="next-steps">
            <li>
              <strong>A date to connect the Flowtra desktop</strong> to your payer portals and payer
              mailbox. Your own staff sign in; nothing changes in your Hospital HIS. Not ready for a
              date? Start with a 30-minute demo on our demo hospital, with invented patients.
            </li>
            <li>
              <strong>Your free assessment within days of connecting,</strong> then the free 60-day
              pilot on your own insured claims, and your decision on day 60.
            </li>
            <li>
              If the whole-hospital system fits, we plan the HIS move with you, desk by desk.
            </li>
          </ol>
        </div>

        <div className="contact-box">
          <a className="button button-primary" href={contact.bookDemoHref}>
            Get your free assessment
          </a>
          <a className="button button-secondary" href={config.demoUrl} target="_blank" rel="noreferrer">
            Try the live demo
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
        <Outcomes />
        <Problem />
        <Watch />
        <Pilot config={config} />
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
