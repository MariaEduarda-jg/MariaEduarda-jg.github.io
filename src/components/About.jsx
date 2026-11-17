import Section from './Section.jsx';
import Icon from './Icon.jsx';
import { education, experience, profile } from '../data/profile.js';

export default function About() {
  const glotec = experience[0];

  return (
    <Section id="sobre" index="01" eyebrow="Sobre mim" title="Engenharia de software com foco em IA aplicada">
      <div className="about-grid">
        <div className="about-text" data-reveal>
          <p className="about-summary">{profile.summary}</p>

          <ul className="interest-list" aria-label="Áreas de interesse">
            {profile.interests.map((interest) => (
              <li key={interest}>{interest}</li>
            ))}
          </ul>
        </div>

        <div className="timeline-wrap" data-reveal>
          <h3 className="subheading">Formação e trajetória</h3>
          <ol className="timeline">
            {education.map((item) => (
              <li key={item.degree} className="timeline-item">
                <span className="timeline-icon" aria-hidden="true">
                  <Icon name="graduation" size={16} />
                </span>
                <div>
                  <p className="timeline-title">{item.degree}</p>
                  <p className="timeline-org">{item.institution}</p>
                  <p className="timeline-meta">{item.status}</p>
                </div>
              </li>
            ))}
            <li className="timeline-item">
              <span className="timeline-icon timeline-icon-accent" aria-hidden="true">
                <Icon name="briefcase" size={16} />
              </span>
              <div>
                <p className="timeline-title">
                  {glotec.role} — {glotec.organization}
                </p>
                <p className="timeline-org">{glotec.affiliation}</p>
                <p className="timeline-meta">
                  <a href="#experiencia">Ver experiência</a>
                </p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </Section>
  );
}
