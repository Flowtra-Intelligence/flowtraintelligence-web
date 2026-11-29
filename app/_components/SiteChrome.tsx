/**
 * Header, first screen, footer and the small building blocks shared by both
 * experiences (company and healthcare). The legal pages keep their own shell in
 * LegalPage.tsx.
 *
 * Visual direction (owner, Nov 2026, "bold modern"): a deep navy first screen with a
 * gradient headline and two overlapping product screenshots; everything below it is
 * light and calm.
 */
import Link from "next/link";
import type { ReactNode } from "react";
import type { Experience } from "../_lib/site-config";
import type { Screen } from "../_lib/screens";

export type NavItem = { label: string; href: string };

function BrandLockup({ experience }: { experience: Experience }) {
  return (
    <a href="#top" className="brand-lockup" aria-label="Flowtra home">
      {/* eslint-disable-next-line @next/next/no-img-element -- small static logo */}
      <img
        src="/flowtra-mark-192.png"
        srcSet="/flowtra-mark-192.png 192w, /flowtra-mark-512.png 512w"
        sizes="40px"
        alt=""
        width={40}
        height={40}
        className="brand-mark"
        draggable={false}
      />
      <span className="brand-name">
        {experience === "company" ? "FLOWTRA INTELLIGENCE" : "FLOWTRA HEALTHCARE"}
      </span>
    </a>
  );
}

export function SiteHeader({
  experience,
  nav,
  cta,
}: {
  experience: Experience;
  nav: NavItem[];
  cta: { label: string; href: string };
}) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <BrandLockup experience={experience} />

        {/* Pages without sections (the demo form) pass an empty nav: no links, no menu. */}
        {nav.length > 0 ? (
          <nav className="site-nav" aria-label="Primary">
            {nav.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
        ) : null}

        <div className="header-actions">
          <a className="button button-light button-small" href={cta.href}>
            {cta.label}
          </a>
          {/* Small screens: the section links fold into a native disclosure menu (no script). */}
          {nav.length > 0 ? (
            <details className="mobile-menu">
              <summary aria-label="Open menu">Menu</summary>
              <nav aria-label="Sections">
                {nav.map((item) => (
                  <a key={item.href} href={item.href}>
                    {item.label}
                  </a>
                ))}
              </nav>
            </details>
          ) : null}
        </div>
      </div>
    </header>
  );
}

export type HeroAction = { label: string; href: string; newTab?: boolean };

/**
 * The first screen: navy, gradient headline accent, primary + outline buttons, and a
 * main screenshot with a smaller one overlapping it (the smaller one hides on phones).
 */
export function DarkHero({
  eyebrow,
  title,
  accent,
  lead,
  primary,
  secondary,
  main,
  overlay,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  lead: ReactNode;
  primary: HeroAction;
  secondary?: HeroAction;
  main: Screen;
  overlay?: Screen;
}) {
  const linkProps = (action: HeroAction) =>
    action.newTab ? { target: "_blank", rel: "noreferrer" } : {};

  return (
    <section className="dark-hero">
      <div className="container dark-hero-grid">
        <div className="dark-hero-copy">
          <p className="pill">{eyebrow}</p>
          <h1>
            {title} <em>{accent}</em>
          </h1>
          <div className="dark-hero-lead">{lead}</div>
          <div className="hero-actions">
            <a className="button button-gradient" href={primary.href} {...linkProps(primary)}>
              {primary.label}
            </a>
            {secondary ? (
              <a className="button button-outline" href={secondary.href} {...linkProps(secondary)}>
                {secondary.label}
              </a>
            ) : null}
          </div>
        </div>

        <div className={`hero-shots${overlay ? "" : " hero-shots-single"}`}>
          <HeroImage screen={main} className="hero-shot-main" />
          {overlay ? <HeroImage screen={overlay} className="hero-shot-overlay" /> : null}
        </div>
      </div>
    </section>
  );
}

function HeroImage({ screen, className }: { screen: Screen; className: string }) {
  return (
    /* eslint-disable-next-line @next/next/no-img-element -- static PNG, sized by width/height */
    <img
      className={className}
      src={screen.src}
      alt={screen.alt}
      width={screen.width}
      height={screen.height}
      loading="eager"
      decoding="async"
    />
  );
}

export function SiteFooter({
  experience,
  siblingSite,
}: {
  experience: Experience;
  siblingSite: { label: string; href: string };
}) {
  const isCompany = experience === "company";
  const label = isCompany ? "Flowtra Intelligence" : "Flowtra Healthcare";
  const linkedInUrl = isCompany
    ? "https://www.linkedin.com/company/flowtraintelligence/"
    : "https://www.linkedin.com/showcase/flowtra-healthcare/";

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>{label}</p>
        <nav className="legal-links" aria-label="Legal and social">
          <a href={siblingSite.href}>{siblingSite.label}</a>
          <Link href="/privacy">Privacy policy</Link>
          <Link href="/terms">Terms of service</Link>
          <a href={linkedInUrl} target="_blank" rel="noreferrer">
            <span className="linkedin-mark" aria-hidden="true">
              in
            </span>
            {label} on LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  );
}

export function SectionHead({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="section-head reveal">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {children ? <div className="section-lead">{children}</div> : null}
    </div>
  );
}

/** A product screen below the first screen, in a light frame. */
export function Screenshot({
  screen,
  caption,
}: {
  screen: Screen;
  caption?: string;
}) {
  return (
    <figure className="screenshot reveal">
      <div className="screenshot-frame">
        {/* eslint-disable-next-line @next/next/no-img-element -- static PNG, sized by width/height */}
        <img
          src={screen.src}
          alt={screen.alt}
          width={screen.width}
          height={screen.height}
          loading="lazy"
          decoding="async"
        />
      </div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
