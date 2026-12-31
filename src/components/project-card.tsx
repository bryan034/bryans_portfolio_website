import "./project-art.css";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import { ProjectImage } from "./project-image";
import { Carousel, Panel } from "./portfolio-controls";

const headlines: Record<string, string> = {
  elo: "From job post to practice plan.",
  "odoo-azure": "Deploy and monitor an ERP system.",
  "credit-risk": "From lending data to a scorecard.",
};

function projectTitle(project: Project) {
  if (project.slug === "credit-risk") return "Credit risk";
  if (project.slug === "odoo-azure") return "Odoo on Azure";
  return project.title;
}

export function ProjectArt({ project }: { project: Project }) {
  const repository = project.repository?.toLowerCase();
  const style =
    repository === "bryan034/food_account_outreach"
      ? "foodfolio"
      : repository === "bryan034/pamas-fault-report-templates"
        ? "reports"
        : project.slug;
  const local =
    style === "foodfolio"
      ? "/images/foodfolio.webp"
      : style === "reports"
        ? "/images/report-formatter.webp"
        : project.cover;
  const capture = local.startsWith("/") ? (
    <img src={local} alt="" />
  ) : (
    <ProjectImage
      src={local}
      alt=""
      width={720}
      height={520}
      sizes="(max-width: 700px) 50vw, 33vw"
    />
  );
  return (
    <div aria-hidden="true" className={`art art-${style}`}>
      {style === "reports" ? (
        [1, 2, 3].map((n) => (
          <div className="snapshot" key={n}>
            {capture}
          </div>
        ))
      ) : (
        <div className="snapshot">{capture}</div>
      )}
    </div>
  );
}

function ProjectPreview({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  const title = projectTitle(project);
  return (
    <Panel
      label={title}
      trigger={featured ? "View project" : title}
      className={featured ? "pill" : "preview-trigger"}
    >
      <article className="project-preview">
        <div>
          <h2>{title}</h2>
          <p>{project.summary}</p>
          <small>{project.role}</small>
          <div className="preview-links">
            {project.demoUrl && (
              <a
                className="button"
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
              >
                Visit {title}
              </a>
            )}
            <Link href={`/projects/${project.slug}`}>Case study</Link>
          </div>
        </div>
        <ProjectArt project={project} />
      </article>
    </Panel>
  );
}

export function SelectedProjects({ projects }: { projects: Project[] }) {
  return (
    <Carousel
      labels={projects.map(projectTitle)}
      slides={projects.map((project) => (
        <article className="feature" key={project.slug}>
          <ProjectArt project={project} />
          <div className="category">
            <span>{project.category}</span>
            <span>{project.status}</span>
          </div>
          <div className="feature-text">
            <h3>
              {project.slug === "elo" ? (
                <img src="/images/brands/elo-logo.svg" alt="elo" />
              ) : (
                projectTitle(project)
              )}
            </h3>
            <p>{headlines[project.slug] ?? project.summary}</p>
            <ProjectPreview featured project={project} />
          </div>
        </article>
      ))}
    />
  );
}

type CollectionProps = { projects: Project[]; preview?: boolean };
function Cards({ projects, preview }: CollectionProps) {
  return (
    <div className="project-grid">
      {projects.map((project) => (
        <article className="project-card" key={project.slug}>
          <ProjectArt project={project} />
          {preview ? (
            <ProjectPreview project={project} />
          ) : (
            <h3>
              <Link href={`/projects/${project.slug}`}>
                {projectTitle(project)}
              </Link>
            </h3>
          )}
          <p>
            {project.slug === "elo" ? "AI study planner" : project.category}
          </p>
        </article>
      ))}
    </div>
  );
}

export function ProjectCollection({ projects, preview }: CollectionProps) {
  const limit = 6;
  return (
    <>
      <Cards preview={preview} projects={projects.slice(0, limit)} />
      {projects.length > limit && (
        <details className="more-projects">
          <summary>More projects ({projects.length - limit})</summary>
          <Cards preview={preview} projects={projects.slice(limit)} />
        </details>
      )}
    </>
  );
}
