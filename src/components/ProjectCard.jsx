import Icon from './Icon.jsx';

export default function ProjectCard({ project, index }) {
  const { id, title, kind, status, description, details, tech, github, featured } = project;
  const headingId = `projeto-${id}`;

  return (
    <article
      id={`card-${id}`}
      className={`project-card${featured ? ' project-card-featured' : ''}`}
      aria-labelledby={headingId}
      data-reveal
    >
      <div className="project-top">
        <span className="project-index" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className={`badge badge-${status.tone}`}>
          <span className="badge-dot" aria-hidden="true" />
          {status.label}
        </span>
      </div>

      <div className="project-body">
        <div className="project-main">
          <p className="project-kind">{kind}</p>
          <h3 id={headingId} className="project-title">
            {title}
          </h3>
          <p className="project-description">{description}</p>
        </div>

        {details && (
          <div className="project-details">
            <p className="project-label">Escopo de pesquisa</p>
            <ul className="detail-list">
              {details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="project-footer">
        <ul className="tag-list" aria-label={`Tecnologias de ${title}`}>
          {tech.map((item) => (
            <li key={item} className="tag">
              {item}
            </li>
          ))}
        </ul>

        {github ? (
          <a
            className="project-link"
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Repositório de ${title} no GitHub (abre em nova aba)`}
          >
            <Icon name="github" size={16} />
            <span>Repositório</span>
            <Icon name="arrowUpRight" size={14} className="project-link-arrow" />
          </a>
        ) : (
          <span className="project-link project-link-disabled">
            <Icon name="lock" size={15} />
            <span>Repositório em breve</span>
          </span>
        )}
      </div>
    </article>
  );
}
