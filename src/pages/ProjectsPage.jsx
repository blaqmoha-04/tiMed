import { Link } from "react-router-dom";
import { GeometryField } from "../components/GeometryField";
import { projects } from "../data/projects";
import { usePageMeta } from "../hooks/usePageMeta";

export function ProjectsPage() {
  usePageMeta(
    "Projects — tiMed.dev",
    "Web development concepts and project previews by Sadik Tijani Mohammed."
  );

  return (
    <section
      className="work section-pad geometry-surface"
      aria-labelledby="projects-title"
    >
      <div className="section-shell">
        <div className="work-intro">
          <h1 id="projects-title">Projects</h1>
          <p>
            Selected web applications with live demos and public source
            repositories.
          </p>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article
              key={project.id}
              className="project-card project-card-large"
              id={project.id}
            >
              <div
                className={`project-visual ${project.visualClass}`}
                role="img"
                aria-label={`${project.title} preview`}
              >
                <img src={project.image} alt={project.imageAlt} />
              </div>

              <div className="project-meta">
                <h3>{project.title}</h3>
                <div className="project-details">
                  <p>{project.description}</p>
                  {project.features && (
                    <ul className="project-feature-list">
                      {project.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  )}
                  <p className="project-note">{project.note}</p>
                </div>

                <Link className="project-text-link" to={project.route}>
                  View project
                </Link>

                <div className="project-actions">
                  <a
                    className="project-text-link project-action-live"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Demo
                  </a>
                  <a
                    className="project-text-link"
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Source
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="work-note mono">
          Both projects have a live demo and public source.
        </p>
      </div>
      <GeometryField layoutIndex={3} />
    </section>
  );
}
