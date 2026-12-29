import Link from "next/link";
import { ArrowUpRight, ArrowDown, Mail } from "lucide-react";
import { profile } from "@/content/profile";

export function Action({
  href,
  children,
  secondary = false,
}: {
  href: string;
  children: React.ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link
      href={href}
      className={"action " + (secondary ? "outline-action" : "primary")}
    >
      {children}
      {secondary ? <ArrowDown size={18} /> : <ArrowUpRight size={18} />}
    </Link>
  );
}

export function Label({ children }: { children: React.ReactNode }) {
  return <p className="label">{children}</p>;
}

export function SectionTitle({
  label,
  title,
  link,
}: {
  label: string;
  title: string;
  link?: [string, string];
}) {
  return (
    <div className="section-title" data-reveal>
      <div>
        <Label>{label}</Label>
        <h2>{title}</h2>
      </div>
      {link && (
        <Link className="text-link" href={link[0]}>
          {link[1]}
          <ArrowUpRight size={17} />
        </Link>
      )}
    </div>
  );
}

export function Intro({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <div className="intro">
      <Label>{label}</Label>
      <h1>
        {title}
        {!title.endsWith("?") && <span className="accent">.</span>}
      </h1>
      <p className="lede">{description}</p>
    </div>
  );
}

export function Socials() {
  return (
    <div className="socials">
      <a href={profile.github} aria-label="GitHub">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 .7a11.6 11.6 0 0 0-3.7 22.6c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.4-1.3-5.4-5.8 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.2-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.9 0c2.2-1.5 3.2-1.2 3.2-1.2.7 1.6.3 2.8.2 3.1.8.8 1.2 1.9 1.2 3.2 0 4.5-2.8 5.5-5.4 5.8.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.6 11.6 0 0 0 12 .7Z" />
        </svg>
      </a>
      <a href={profile.linkedin} aria-label="LinkedIn">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path
            d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2M5 9v10h3V9M6.5 4a1.8 1.8 0 1 0 .01 0M10 9v10h3v-5.4c0-2.7 3.7-3.1 3.7 0V19H20v-6.4c0-4.3-4.7-5.1-7-2.3V9Z"
            fillRule="evenodd"
          />
        </svg>
      </a>
      <a href={"mailto:" + profile.email} aria-label="Email Ashok">
        <Mail size={21} />
      </a>
    </div>
  );
}
