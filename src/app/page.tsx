import Link from "next/link";
import Image from "next/image";
import { getHomepageProjects } from "@/lib/project-catalog";
import { experiences, profile } from "@/lib/profile";
import { ProjectCard } from "@/components/project-card";
import {
  OutArrow,
  DownArrow,
  RightArrow,
  EmailIcon,
  GitHubLogo,
  LinkedInLogo,
} from "@/components/icons";

export const revalidate = 3600;

export default async function Home() {
  const featured = await getHomepageProjects();
  return (
    <main id="main">
      <section className="hero wrap" aria-labelledby="hero-title">
        <h1 id="hero-title" className="hero-title">
          <span>Bryan</span> <span>Chang</span>
        </h1>

        <div className="hero-grid">
          <dl className="hero-meta">
            <div>
              <dt>Based in</dt>
              <dd>Singapore</dd>
            </div>
            <div>
              <dt>Studying at</dt>
              <dd>Singapore Management University</dd>
            </div>
            <div>
              <dt>Currently exploring</dt>
              <dd>Agentic AI & Product Development</dd>
            </div>
          </dl>

          <div className="hero-portrait">
            <Image
              src="/images/bryan-chang.png"
              alt="Bryan Chang"
              fill
              sizes="(max-width: 760px) 320px, (max-width: 1050px) 35vw, 300px"
              priority
            />
          </div>

          <div className="hero-copy">
            <p className="hero-subtitle">
              Shipping products.
              <br />
              Leveraging AI.
            </p>
            <p className="hero-description">
              Information Systems undergraduate at SMU, graduating in 2028.
              Building practical solutions to solve pain points.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">
                View projects <DownArrow />
              </a>
              <a
                className="text-link hero-github"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub <OutArrow />
              </a>
            </div>
            <p className="hero-note">
              <span className="status-dot" aria-hidden="true" />
              Seeking roles in Applied AI & Software Engineering
            </p>
          </div>
        </div>
      </section>

      <section
        id="work"
        className="section wrap"
        aria-labelledby="work-heading"
      >
        <div className="section-head">
          <h2 id="work-heading">Selected projects</h2>
          <p className="section-intro">
            Selected independent and academic projects, with a clear view of
            the work I personally owned.
          </p>
        </div>
        <div className="project-grid">
          {featured.map((project, index) => (
            <ProjectCard project={project} index={index} key={project.slug} />
          ))}
        </div>
        <Link href="/projects" className="more-bar">
          <span>All projects</span>
          <RightArrow />
        </Link>
      </section>

      <section
        id="experience"
        className="experience-section"
        aria-labelledby="experience-heading"
      >
        <div className="wrap">
          <div className="section-head">
            <h2 id="experience-heading">Experience</h2>
            <p className="section-intro">
              From Agentic AI in healthcare to an early-stage venture, I’ve
              worked at the intersection of technology, people, and business.
            </p>
          </div>
          <div className="experience-list">
            {experiences.map((exp, index) => (
              <details
                key={exp.company}
                className="experience-item"
                open={index === 0}
              >
                <summary>
                  <span className="experience-date">{exp.date}</span>
                  <h3>{exp.company}</h3>
                  <p className="experience-role">{exp.role}</p>
                  <span className="experience-type">{exp.type}</span>
                  <span className="expand-symbol" aria-hidden="true" />
                </summary>
                <div className="experience-body">
                  <p>{exp.summary}</p>
                  <ul>
                    {exp.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="skills-heading">
        <div className="section-head">
          <h2 id="skills-heading">Skills</h2>
          <p className="section-intro">
            Technical foundations, grounded in product and business context.
          </p>
        </div>
        <div className="capability-grid">
          <article>
            <h3>AI & Machine Learning</h3>
            <p>
              Model evaluation, agentic AI, supervised learning and prompt
              engineering.
            </p>
            <Link href="/projects/credit-risk" className="text-link">
              Explore the ML project <OutArrow size={15} />
            </Link>
          </article>
          <article>
            <h3>Software & Systems</h3>
            <p>
              Full Stack Development, Docker, API Gateways, DevOps on Microsoft
              Azure.
            </p>
            <Link href="/projects/travel-booking" className="text-link">
              Explore the systems project <OutArrow size={15} />
            </Link>
          </article>
          <article>
            <h3>Product Development & Analytics</h3>
            <p>
              Customer discovery, GTM, financial modelling, and data analytics.
            </p>
            <a href="#experience" className="text-link">
              Explore my experience <OutArrow size={15} />
            </a>
          </article>
        </div>
      </section>

      <section
        id="about"
        className="about-section wrap"
        aria-labelledby="about-heading"
      >
        <h2 id="about-heading" className="about-statement">
          Technical foundation.
          <br />
          Product perspective.
        </h2>
        <div className="about-columns">
          <p>
            I’m studying Information Systems at SMU, majoring in Product
            Development and Business Analytics, with expected graduation in
            2028. I bridge the gap between complex problems and technical
            solutions by grounding product decisions in user needs and
            real-world impact.
          </p>
          <p>
            Outside of work and school, you’ll find me travelling, playing
            tennis, or trying out new food places{" "}
            <i>(if you have any recommendations let me know)!</i>
          </p>
        </div>
      </section>

      <section
        id="contact"
        className="contact-section"
        aria-labelledby="contact-heading"
      >
        <div className="wrap">
          <div className="contact-top">
            <h2 id="contact-heading">Let’s build something useful.</h2>
            <a
              href={`mailto:${profile.email}`}
              className="contact-arrow"
              aria-label="Email Bryan Chang"
            >
              <OutArrow size={46} />
            </a>
          </div>
          <div className="contact-bottom">
            <p>Open to AI and software engineering opportunities.</p>
            <div>
              <a href={`mailto:${profile.email}`}>
                Email me <EmailIcon />
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub <GitHubLogo />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn <LinkedInLogo />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
