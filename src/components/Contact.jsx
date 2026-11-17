import Section from './Section.jsx';
import Icon from './Icon.jsx';
import { links } from '../data/profile.js';

function displayUrl(url) {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
}

export default function Contact() {
  // Só exibe os canais configurados em src/data/profile.js.
  const channels = [
    links.github && {
      id: 'github',
      label: 'GitHub',
      value: displayUrl(links.github),
      href: links.github,
      icon: 'github',
      external: true,
    },
    links.linkedin && {
      id: 'linkedin',
      label: 'LinkedIn',
      value: displayUrl(links.linkedin),
      href: links.linkedin,
      icon: 'linkedin',
      external: true,
    },
    links.email && {
      id: 'email',
      label: 'E-mail',
      value: links.email,
      href: `mailto:${links.email}`,
      icon: 'mail',
      external: false,
    },
  ].filter(Boolean);

  return (
    <Section
      id="contato"
      index="05"
      eyebrow="Contato"
      title="Vamos conversar"
      intro="Tenho interesse em oportunidades de estágio e posições iniciais em Inteligência Artificial, Machine Learning e Engenharia de Software."
      className="section-contact"
    >
      <ul className="contact-grid">
        {channels.map((channel) => (
          <li key={channel.id} data-reveal>
            <a
              className="contact-card"
              href={channel.href}
              {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <span className="contact-icon" aria-hidden="true">
                <Icon name={channel.icon} size={20} />
              </span>
              <span className="contact-text">
                <span className="contact-label">{channel.label}</span>
                <span className="contact-value">{channel.value}</span>
              </span>
              <Icon name="arrowUpRight" size={16} className="contact-arrow" />
              {channel.external && <span className="sr-only">(abre em nova aba)</span>}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
