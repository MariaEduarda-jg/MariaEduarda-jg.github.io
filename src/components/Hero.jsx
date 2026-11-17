import ButtonLink from './ButtonLink.jsx';
import NetworkGraphic from './NetworkGraphic.jsx';
import { links, profile } from '../data/profile.js';

export default function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="inicio-titulo">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="hero-kicker">
            <span className="status-dot" aria-hidden="true" />
            Em busca de estágio em IA, Machine Learning e Engenharia de Software
          </p>

          <h1 id="inicio-titulo" className="hero-title">
            {profile.name}
          </h1>

          <p className="hero-role">
            <span>{profile.title}</span>
            <span className="hero-role-sep" aria-hidden="true">
              /
            </span>
            <span className="hero-role-focus">{profile.focus}</span>
          </p>

          <p className="hero-lead">
            Estudante na Universidade de Brasília (UnB), com experiência acadêmica e prática em processamento de
            linguagem natural, modelos de linguagem, análise de dados e desenvolvimento de aplicações.
          </p>

          <div className="hero-actions">
            <ButtonLink href={links.github} icon="github" label="GitHub (abre em nova aba)">
              GitHub
            </ButtonLink>
            {links.linkedin && (
              <ButtonLink href={links.linkedin} icon="linkedin" variant="secondary" label="LinkedIn (abre em nova aba)">
                LinkedIn
              </ButtonLink>
            )}
            <ButtonLink href="#projetos" variant="ghost" external={false}>
              Ver projetos
            </ButtonLink>
          </div>
        </div>

        <div className="hero-visual">
          <NetworkGraphic />
        </div>
      </div>
    </section>
  );
}
