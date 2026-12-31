import { profile } from "@/lib/profile";

export function Footer() {
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="contact-line">
          <a href={`mailto:${profile.email}`} aria-label="Email me">
            Get in touch
          </a>
          <div>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
        <small>
          <a href="https://commons.wikimedia.org/wiki/File:Panorama_of_Singapore%27s_Marina_Bay.jpg">
            Marina Bay
          </a>{" "}
          by Rocks n’ Scapes ·{" "}
          <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a> ·
          Cropped and colour graded
        </small>
      </div>
    </footer>
  );
}
