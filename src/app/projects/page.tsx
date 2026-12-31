import type { Metadata } from "next";
import { getProjectCatalog } from "@/lib/project-catalog";
import { ProjectCollection } from "@/components/project-card";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Software, applied AI, analytics and cloud projects by Bryan Chang.",
};
export const revalidate = 3600;

export default async function Projects() {
  const projects = await getProjectCatalog();
  return (
    <main id="main" className="wrap projects-page">
      <div className="section-bar">
        <h1>Projects</h1>
        <span>({projects.length})</span>
      </div>
      <ProjectCollection projects={projects} />
    </main>
  );
}
