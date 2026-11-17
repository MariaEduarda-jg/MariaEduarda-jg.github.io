import Section from './Section.jsx';
import Icon from './Icon.jsx';
import { experience } from '../data/profile.js';

export default function Experience() {
  return (
    <Section id="experiencia" index="04" eyebrow="Experiência" title="Pesquisa e desenvolvimento na UnB">
      {experience.map((item, index) => (
        <article
          key={item.organization}
          className="experience-card"
          aria-labelledby={`experiencia-${index}`}
          data-reveal
        >
          <div className="experience-aside">
            <span className="experience-icon" aria-hidden="true">
              <Icon name="briefcase" size={20} />
            </span>
            <p className="experience-role">{item.role}</p>
            <h3 id={`experiencia-${index}`} className="experience-org">
              {item.organization}
            </h3>
            <p className="experience-affiliation">{item.affiliation}</p>
          </div>

          <div className="experience-content">
            <p className="experience-description">{item.description}</p>
            <ul className="experience-list">
              {item.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
            <div className="experience-footer">
              <ul className="tag-list" aria-label="Tecnologias utilizadas">
                {item.tags.map((tag) => (
                  <li key={tag} className="tag">
                    {tag}
                  </li>
                ))}
              </ul>
              {item.projectId && (
                <a className="text-link" href={`#card-${item.projectId}`}>
                  Ver projeto Cidade Viva
                  <Icon name="arrowUpRight" size={14} />
                </a>
              )}
            </div>
          </div>
        </article>
      ))}
    </Section>
  );
}
