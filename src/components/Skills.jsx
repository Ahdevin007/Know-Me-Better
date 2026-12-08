export default function Skills({ skills }) {
  return (
    <section id="skills" className="wrap">
      <span className="eyebrow">skills</span>
      <h2>What I build with</h2>
      <div>
        {skills.map((group) => (
          <div className="skillgroup" key={group.label}>
            <div className="label">{group.label}</div>
            <div className="tags">
              {group.items.map((item) => (
                <span className="tag" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
