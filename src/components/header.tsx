import Link from "next/link";
import { OutArrow } from "./icons";
import { profile } from "@/lib/profile";
export function Header() {
  return (
    <header className="site-header wrap">
      <Link href="/" className="logo" aria-label="Bryan Chang home">
        <svg viewBox="0 0 64 64" width="40" height="40" aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="#482414" />
          <text
            x="12"
            y="42"
            fill="#F6F1E0"
            fontFamily="Arial,Helvetica,sans-serif"
            fontSize="28"
            fontWeight="700"
            letterSpacing="-2"
          >
            BC
          </text>
        </svg>
      </Link>
      <nav aria-label="Main navigation">
        <Link href="/projects">Projects</Link>
        <Link href="/#experience">Experience</Link>
        <Link href="/#about">About</Link>
        <a href={profile.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </nav>
      <a href={`mailto:${profile.email}`} className="header-contact">
        Contact <OutArrow size={15} />
      </a>
    </header>
  );
}
