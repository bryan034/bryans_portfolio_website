import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { ProjectCollection } from "../src/components/project-card";
import { getProjects } from "../src/lib/projects";
import { getHomepageProjects } from "../src/lib/project-catalog";
vi.mock("server-only", () => ({}));

describe("portfolio layout", () => {
  it("keeps elo first regardless of catalog order", () => {
    expect(
      getHomepageProjects(getProjects().reverse()).map((p) => p.slug),
    ).toEqual(["elo", "odoo-azure", "credit-risk"]);
  });
  it("discloses only projects after the sixth", () => {
    const projects = Array.from({ length: 7 }, (_, i) => ({
      ...getProjects()[0],
      slug: "example-" + (i + 1),
      title: "Example " + (i + 1),
    }));
    const render = (count: number) =>
      renderToStaticMarkup(
        createElement(ProjectCollection, {
          projects: projects.slice(0, count),
        }),
      );
    expect(render(6)).not.toContain("<details");
    const [visible, more] = render(7).split("<details");
    expect(visible.match(/class="project-card"/g)).toHaveLength(6);
    expect(visible).not.toContain("Example 7");
    expect(more).toContain("More projects (1)");
    expect(more).toContain("Example 7");
  });
});
