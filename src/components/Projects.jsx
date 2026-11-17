import Section from './Section.jsx';
import ProjectCard from './ProjectCard.jsx';
import { projects } from '../data/profile.js';

export default function Projects() {
  return (
    <Section
      id="projetos"
      index="02"
      eyebrow="Projetos"
      title="Pesquisa, dados e produtos de software"
      intro="Projetos autorais, acadêmicos e de pesquisa envolvendo modelos de linguagem, NLP, análise de grafos e desenvolvimento de aplicações."
    >
      <div className="project-grid">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </Section>
  );
}
