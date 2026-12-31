import { Globe } from "lucide-react";
import { getHomepageProjects, getProjectCatalog } from "@/lib/project-catalog";
import { experiences } from "@/lib/profile";
import { Header } from "@/components/header";
import {
  ProjectCollection,
  SelectedProjects,
  ProjectArt,
} from "@/components/project-card";
import { CompanyLogo, Experience } from "@/components/experience";
import { Intro } from "@/components/portfolio-controls";
import "./portfolio.css";

export const revalidate = 3600;

export default async function Home() {
  const catalog = await getProjectCatalog();
  const selected = getHomepageProjects(catalog);
  const projects = [
    ...selected,
    ...catalog.filter((project) => !selected.includes(project)),
  ];
  return (
    <main id="main">
      <section className="hero" aria-label="Bryan Chang">
        <img
          className="skyline"
          src="/images/marina-bay.jpg"
          alt="Singapore skyline across Marina Bay"
          fetchPriority="high"
        />
        <img
          className="monogram"
          src="/images/bc.webp"
          alt="BC"
          fetchPriority="high"
        />
        <Header projects={projects} />
        <div className="hero-base wrap">
          <span>Applied AI &amp; Software</span>
          <span>
            <Globe aria-hidden="true" size={17} />
            Singapore
          </span>
        </div>
        <Intro>
          <div className="intro-projects">
            {projects.slice(0, 6).map((project) => (
              <ProjectArt key={project.slug} project={project} />
            ))}
          </div>
          <div className="intro-logos">
            {experiences.map((company) => (
              <CompanyLogo key={company.company} company={company} />
            ))}
          </div>
        </Intro>
      </section>
      <SelectedProjects projects={selected} />
      <div className="wrap portfolio-index">
        <section id="projects">
          <div className="section-bar">
            <h2>All projects</h2>
            <span>({projects.length})</span>
          </div>
          <ProjectCollection preview projects={projects} />
        </section>
        <section id="experience">
          <div className="section-bar">
            <h2>Experience</h2>
            <span>({experiences.length})</span>
          </div>
          <Experience />
        </section>
      </div>
    </main>
  );
}
