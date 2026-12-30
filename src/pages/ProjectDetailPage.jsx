import { Link, Navigate, useParams } from "react-router-dom";
import { GeometryField } from "../components/GeometryField";
import { projectsById } from "../data/projects";
import { usePageMeta } from "../hooks/usePageMeta";

export function ProjectDetailPage() {
  const { id } = useParams();
  const project = projectsById[id];

  usePageMeta(
    project ? `${project.title} — tiMed.dev` : "Projects — tiMed.dev",
    project?.metaDescription
  );

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  return (
    <section
      className="work section-pad geometry-surface"
      aria-labelledby={`${project.id}-title`}
    >
      <div className="section-shell">
        <div className="work-intro">
          <h1 id={`${project.id}-title`}>{project.title}</h1>
          <p>{project.subtitle}</p>
        </div>

        <div className="project-card-large" id={`${project.id}-overview`}>
          <div
            className={`project-visual ${project.visualClass}`}
            role="img"
            aria-label={project.visualAriaLabel}
          >
            <img src={project.image} alt={project.imageAlt} />
          </div>

          <div className="project-meta">
            <h2>Overview</h2>
            <div className="project-details">
              <p>{project.overview}</p>
            </div>

            {project.useActionButtons ? (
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
            ) : (
              <>
                <a
                  className="project-text-link"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View live project
                </a>
                <a
                  className="project-text-link"
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View source
                </a>
              </>
            )}
          </div>
        </div>

        <section
          className="about-grid project-story-section"
          aria-labelledby={`${project.id}-why-title`}
        >
          <div>
            <h2 id={`${project.id}-why-title`}>Why I Built This</h2>
          </div>
          <div className="about-copy">
            {project.whyBuilt.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        {project.problem ? (
          <>
            <div className="about-grid project-story-section">
              <div>
                <h2>Problem</h2>
                <p>{project.problem}</p>
                <h2>Approach</h2>
                <p>{project.approach}</p>
              </div>
              <div className="about-copy">
                <h2>{project.featuresHeading}</h2>
                <ul className="project-feature-list">
                  {project.detailFeatures.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="about-grid project-story-section">
              <div>
                <h2>Design and development</h2>
                <p>{project.designAndDevelopment}</p>
              </div>
              <div className="about-copy">
                <h2>Technologies</h2>
                <ul className="project-feature-list">
                  {project.tech.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </>
        ) : (
          <div className="about-grid project-story-section">
            <div className="about-copy">
              <h2>{project.featuresHeading}</h2>
              <ul className="project-feature-list">
                {project.detailFeatures.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
            <div className="about-copy">
              <h2>Technologies</h2>
              <ul className="project-feature-list">
                {project.tech.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {project.showBackLink && (
          <Link className="text-link" to="/projects">
            Back to projects
          </Link>
        )}
      </div>
      <GeometryField layoutIndex={3} />
    </section>
  );
}
