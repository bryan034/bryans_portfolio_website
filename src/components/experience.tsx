import { experiences } from "@/lib/profile";
import { Panel } from "./portfolio-controls";

export function CompanyLogo({
  company,
}: {
  company: (typeof experiences)[number];
}) {
  return (
    <div className="company-logo">
      <img src={company.logo} alt="" />
    </div>
  );
}

export function Experience() {
  return (
    <div className="experience-grid">
      {experiences.map((company) => (
        <Panel
          key={company.company}
          label={company.company}
          className="role"
          trigger={
            <>
              <CompanyLogo company={company} />
              <strong>{company.company}</strong>
              <span>{company.role}</span>
            </>
          }
        >
          <article className="role-detail">
            <CompanyLogo company={company} />
            <div>
              <h2>{company.company}</h2>
              <p>{company.role}</p>
              <small>{company.date}</small>
              <ul>
                {company.details.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </article>
        </Panel>
      ))}
    </div>
  );
}
