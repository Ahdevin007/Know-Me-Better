export default function Contact({ email, links }) {
  return (
    <section id="contact" className="wrap contact">
      <span className="eyebrow">contact</span>
      <h2>Let&apos;s build something.</h2>
      <p className="contact-lead">
        Open to AI/ML roles, collaborations, and interesting problems.
      </p>
      <a className="mail" href={`mailto:${email}`}>
        {email}
      </a>
      <div className="socials">
        <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a href={links.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href={`mailto:${email}`}>Email</a>
      </div>
    </section>
  );
}
