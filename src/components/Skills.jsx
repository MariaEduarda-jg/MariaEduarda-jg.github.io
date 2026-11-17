import Section from './Section.jsx';
import Icon from './Icon.jsx';
import { skills } from '../data/profile.js';

export default function Skills() {
  return (
    <Section
      id="habilidades"
      index="03"
      eyebrow="Habilidades técnicas"
      title="Ferramentas com que trabalho"
      intro="Organizadas por área, com destaque para o trabalho com inteligência artificial e modelos de linguagem."
    >
      <div className="skills-grid">
        {skills.map((group) => (
          <section
            key={group.id}
            className={`skill-card skill-card-${group.id}${group.highlight ? ' skill-card-highlight' : ''}`}
            aria-labelledby={`skill-${group.id}`}
            data-reveal
          >
            <header className="skill-header">
              <span className="skill-icon" aria-hidden="true">
                <Icon name={group.icon} size={18} />
              </span>
              <h3 id={`skill-${group.id}`} className="skill-title">
                {group.title}
              </h3>
              <span className="skill-count" aria-label={`${group.items.length} itens`}>
                {String(group.items.length).padStart(2, '0')}
              </span>
            </header>
            <ul className="chip-list">
              {group.items.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Section>
  );
}
