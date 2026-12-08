function renderHighlighted(text) {
  return text.split(/(\*\*.*?\*\*)/g).map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

export default function About({ bio, learning }) {
  return (
    <section id="about" className="wrap">
      <span className="eyebrow">about</span>
      <div className="about-grid">
        <div className="bio">
          {bio.map((paragraph, idx) => (
            <p key={idx}>{renderHighlighted(paragraph)}</p>
          ))}
        </div>
        <div className="learning">
          <h3>currently learning</h3>
          <ul>
            {learning.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
