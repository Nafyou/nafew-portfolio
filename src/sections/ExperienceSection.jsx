import ExperienceCard from '../components/ExperienceCard';

export default function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <div className="section-header reveal">
        <div className="section-label">Career</div>
        <h2 className="section-title">Experience</h2>
        <p className="section-subtitle">Building production systems at scale</p>
      </div>

      <ExperienceCard
        title="Software Engineer"
        company="AT&T"
        date="July 2023 - Present"
        description="Building internal tools and automated systems that empower teams across the organization. Focus on performance, scalability, and creating delightful developer experiences."
        highlights={[
          'Built API ingestion system auto-generating docs for 100+ internal API specs',
          '99% reduction in First Contentful Paint via code splitting & lazy loading',
          'Created tooling enabling non-technical teams to manage complex documentation',
        ]}
      />
    </section>
  );
}
