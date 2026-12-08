import { useReveal } from '../hooks/useReveal';

function TimelineItem({ item }) {
  const [ref, visible] = useReveal();

  return (
    <div ref={ref} className={`tl-item reveal${visible ? ' in' : ''}`}>
      <div className="when">{item.when}</div>
      <h3>{item.title}</h3>
      <p>{item.desc}</p>
    </div>
  );
}

export default function Journey({ timeline }) {
  return (
    <section id="journey" className="wrap">
      <span className="eyebrow">journey</span>
      <h2>The path so far</h2>
      <div className="timeline">
        {timeline.map((item) => (
          <TimelineItem key={`${item.when}-${item.title}`} item={item} />
        ))}
      </div>
    </section>
  );
}
