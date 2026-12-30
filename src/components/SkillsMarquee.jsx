import { skillCategories } from "../data/skills";

function LogoRow({ items }) {
  return (
    <ul className="technology-group" aria-hidden="true">
      {items.map((item) => (
        <li
          key={item.name}
          className="technology-logo"
          title={
            item.description ? `${item.name} — ${item.description}` : item.name
          }
          data-tooltip={item.name}
          data-description={item.description}
        >
          <svg viewBox="0 0 24 24">
            <use href={item.icon} />
          </svg>
        </li>
      ))}
    </ul>
  );
}

export function SkillsMarquee() {
  return (
    <>
      <ul className="skills-accessible-list" aria-label="Technologies">
        {skillCategories.map((category) => (
          <li key={category.id}>{category.summary}</li>
        ))}
      </ul>

      <div className="skills-marquees">
        {skillCategories.map((category) => (
          <section
            key={category.id}
            className="skill-category"
            aria-labelledby={category.id}
          >
            <h3 id={category.id}>{category.title}</h3>
            <div className="technology-marquee">
              <div className="technology-track">
                <LogoRow items={category.items} />
                <LogoRow items={category.items} />
              </div>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
