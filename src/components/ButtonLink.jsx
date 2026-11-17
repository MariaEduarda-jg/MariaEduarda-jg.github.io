import Icon from './Icon.jsx';

/** Link estilizado como botão. Links externos abrem em nova aba com segurança. */
export default function ButtonLink({ href, icon, children, variant = 'primary', external = true, label }) {
  const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <a className={`btn btn-${variant}`} href={href} aria-label={label} {...externalProps}>
      {icon && <Icon name={icon} size={18} />}
      <span>{children}</span>
    </a>
  );
}
