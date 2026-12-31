import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import { profile } from "@/lib/profile";
import { Panel } from "./portfolio-controls";
import { ProjectCollection } from "./project-card";
import { Experience } from "./experience";

export function Header({ projects }: { projects?: Project[] }) {
  return (
    <header className="site-header wrap">
      {projects ? (
        <h1>{profile.name}</h1>
      ) : (
        <Link href="/" className="home-link">
          {profile.name}
        </Link>
      )}
      <nav aria-label="Main navigation">
        {projects ? (
          <Panel label="Projects">
            <section className="directory">
              <h2>Projects</h2>
              <ProjectCollection projects={projects} />
            </section>
          </Panel>
        ) : (
          <Link href="/projects">Projects</Link>
        )}
        <Panel label="Experience">
          <section className="directory">
            <h2>Experience</h2>
            <Experience />
          </section>
        </Panel>
        <Panel label="About">
          <article className="bio">
            <Image
              src="/images/bryan-chang.png"
              alt={profile.name}
              loading="eager"
              width={520}
              height={520}
              sizes="(max-width: 700px) 22vw, 380px"
            />
            <div>
              <h2 id="about-heading" className="about-statement">
                Technical foundation.
                <br />
                Product perspective.
              </h2>
              <div className="about-columns">
                <p>
                  I’m studying Information Systems at SMU, majoring in Product
                  Development and Business Analytics, with expected graduation
                  in 2028. I bridge the gap between complex problems and
                  technical solutions by grounding product decisions in user
                  needs and real-world impact.
                </p>
                <p>
                  Outside of work and school, you’ll find me travelling, playing
                  tennis, or trying out new food places{" "}
                  <i>(if you have any recommendations let me know)!</i>
                </p>
              </div>

              <a href={`mailto:${profile.email}`}>Email me</a>
            </div>
          </article>
        </Panel>
      </nav>
    </header>
  );
}
