import FlowField from './FlowField';

export default function Hero({ name, status, tagline, links }) {
  const [firstName, ...rest] = name.split(' ');
  const lastName = rest.join(' ');

  return (
    <header id="top">
      <FlowField />
      <div className="hero-veil" />
      <div className="wrap hero-inner">
        <div className="status">
          <span className="dot" />
          <span>{status}</span>
        </div>
        <h1>
          {firstName}{' '}
          {lastName && <span className="grad">{lastName}</span>}
        </h1>
        <p className="tagline">{tagline}</p>
        <div className="cta">
          <a
            className="btn solid"
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>
          <a
            className="btn ghost"
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>
          <a
            className="btn ghost"
            href={links.resume}
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume ↗
          </a>
        </div>
      </div>
      <a className="scrollcue" href="#about">
        scroll
        <span />
      </a>
    </header>
  );
}
