import { Link } from "react-router-dom";
import { GeometryField } from "../components/GeometryField";
import { SkillsMarquee } from "../components/SkillsMarquee";
import { projects } from "../data/projects";
import { usePageMeta } from "../hooks/usePageMeta";

export function HomePage() {
  usePageMeta(
    "Home — tiMed.dev",
    "Explore Sadik Tijani Mohammed's web development projects, skills, articles and background."
  );

  return (
    <>
      <section className="hero section-shell" aria-labelledby="hero-title">
        <div className="hero-layout">
          <div className="hero-copy">
            <p className="home-role">Web Developer</p>
            <h1 id="hero-title">Hello, I&apos;m Sadik Tijani Mohammed</h1>
            <p className="hero-intro">
              I build functional, accessible and well-crafted websites that
              solve real problems.
            </p>
            <div className="home-actions">
              <Link className="text-link" to="/about">
                About me
              </Link>
              <Link className="work-link" to="/projects">
                Explore projects
              </Link>
            </div>
          </div>

          <div
            className="portrait-wrap"
            aria-label="Portrait of Sadik Tijani Mohammed"
          >
            <div className="portrait-frame">
              <img
                src="/tiMed/assets/images/sadik-portrait.png"
                alt="Portrait of Sadik Tijani Mohammed"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        className="home-work work section-pad geometry-surface"
        aria-labelledby="home-projects-title"
      >
        <div className="section-shell">
          <div className="home-section-heading home-work-heading">
            <div>
              <h2 id="home-projects-title">Selected projects</h2>
              <p>Selected web applications with live demos.</p>
            </div>
            <Link className="home-section-link" to="/projects">
              All projects
            </Link>
          </div>

          <div className="home-project-grid">
            {projects.map((project) => (
              <article key={project.id} className="home-project">
                <Link
                  className={`project-visual ${project.visualClass}`}
                  to={project.route}
                  aria-label={`View the ${project.title} project details`}
                >
                  <img src={project.image} alt={project.homeImageAlt} />
                </Link>
                <div className="home-project-copy">
                  <div>
                    <h3>
                      <Link to={project.route}>{project.title}</Link>
                    </h3>
                    <p>{project.summary}</p>
                  </div>
                  <ul className="home-tech" aria-label="Technologies used">
                    {project.tech.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
        <GeometryField layoutIndex={3} />
      </section>

      <section
        className="home-profile section-pad geometry-surface"
        aria-label="About and skills"
      >
        <div className="section-shell home-profile-grid">
          <div className="home-about-summary">
            <h2>About</h2>
            <p>
              My development practice starts with HTML, CSS and JavaScript.
              I&apos;m interested in making websites that are clear, accessible
              and useful, while continuing to explore Python and Flask.
            </p>
            <Link className="text-link" to="/about">
              More about my journey
            </Link>
          </div>

          <div className="home-skills-summary">
            <h2>Skills</h2>
            <SkillsMarquee />
            <Link className="text-link" to="/about#technologies">
              More about my skills
            </Link>
          </div>
        </div>
        <GeometryField layoutIndex={0} />
      </section>

      <section
        className="home-contact geometry-surface"
        aria-labelledby="home-contact-title"
      >
        <div className="section-shell home-contact-inner">
          <div>
            <h2 id="home-contact-title">Get in touch</h2>
            <p>
              Have a question or want to talk about a web project? I&apos;d be
              glad to hear from you.
            </p>
          </div>
          <Link className="home-contact-link" to="/contact">
            Visit the contact page
          </Link>
        </div>
        <GeometryField layoutIndex={1} />
      </section>
    </>
  );
}
