import { useReveal } from '../hooks/useReveal';

function ProjectCard({ project, index }) {
  const [ref, visible] = useReveal();

  return (
    <a
      ref={ref}
      className={`card reveal${visible ? ' in' : ''}`}
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span className="num">{String(index + 1).padStart(2, '0')}</span>
      <h3>{project.title}</h3>
      <p>{project.desc}</p>
      <div className="stack">
        {project.stack.map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>
      <span className="go">View project →</span>
    </a>
  );
}

export default function Projects({ projects }) {
  return (
    <section id="work" className="wrap">
      <span className="eyebrow">work</span>
      <h2>Selected projects</h2>
      <div className="projects">
        {projects.map((project, idx) => (
          <ProjectCard key={project.title} project={project} index={idx} />
        ))}
      </div>
    </section>
  );
}
