/**
 * Header, footer and the small building blocks shared by both experiences
 * (company and healthcare). The legal pages keep their own shell in LegalPage.tsx.
 */
import Link from "next/link";
import type { ReactNode } from "react";
import type { Experience } from "../_lib/site-config";

export type NavItem = { label: string; href: string };

function BrandLockup({ experience }: { experience: Experience }) {
  const isCompany = experience === "company";
  return (
    <a href="#top" className="brand-lockup" aria-label="Flowtra home">
      {/* eslint-disable-next-line @next/next/no-img-element -- small static logo */}
      <img
        src={isCompany ? "/flowtra-intelligence-company-logo.png" : "/flowtra-mark-192.png"}
        srcSet={isCompany ? undefined : "/flowtra-mark-192.png 192w, /flowtra-mark-512.png 512w"}
        sizes="48px"
        alt=""
        width={48}
        height={48}
        className="brand-mark"
        draggable={false}
      />
      <span className="brand-copy">
        <strong>{isCompany ? "FLOWTRA INTELLIGENCE" : "FLOWTRA HEALTHCARE"}</strong>
        <small>{isCompany ? "Software for hospital operations" : "Hospital revenue and HIS"}</small>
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

        <nav className="site-nav" aria-label="Primary">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a className="button button-primary button-small" href={cta.href}>
            {cta.label}
          </a>
          {/* Small screens: the section links fold into a native disclosure menu (no script). */}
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
        </div>
      </div>
    </header>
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
    <div className="section-head">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {children ? <div className="section-lead">{children}</div> : null}
    </div>
  );
}

/** A cleared product still. Width and height are the file's pixel size, so nothing shifts on load. */
export function Screenshot({
  src,
  alt,
  width,
  height,
  caption,
  priority = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  priority?: boolean;
}) {
  return (
    <figure className="screenshot">
      <div className="screenshot-frame">
        {/* Plain img on purpose: static PNGs, no image service needed on Netlify. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
        />
      </div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
