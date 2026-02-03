export default function ExperienceCard({
  title,
  company,
  date,
  description,
  highlights,
}) {
  return (
    <div className="experience-card reveal">
      <div className="experience-header">
        <div>
          <h3 className="experience-title">{title}</h3>
          <p className="experience-company">{company}</p>
        </div>
        <span className="experience-date">{date}</span>
      </div>
      <p className="experience-description">{description}</p>
      <ul className="experience-highlights">
        {highlights.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
