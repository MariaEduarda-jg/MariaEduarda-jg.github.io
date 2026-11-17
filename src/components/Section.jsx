/** Estrutura comum das seções: rótulo numerado, título e conteúdo. */
export default function Section({ id, index, eyebrow, title, intro, children, className = '' }) {
  const headingId = `${id}-titulo`;
  return (
    <section id={id} className={`section ${className}`} aria-labelledby={headingId}>
      <div className="container">
        <header className="section-header" data-reveal>
          <p className="eyebrow">
            <span className="eyebrow-index">{index}</span>
            {eyebrow}
          </p>
          <h2 id={headingId} className="section-title">
            {title}
          </h2>
          {intro && <p className="section-intro">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
