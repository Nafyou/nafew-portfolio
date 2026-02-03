import ProjectCard from '../components/ProjectCard';

const projects = [
  {
    number: '01',
    title: 'Penguin Steps',
    description:
      "A playful take on fitness tracking. Users become penguins exploring the Arctic based on their real step count. Connect with nearby walkers, track your journey, and discover new territories—all while staying motivated to hit your daily goals.",
    tags: ['React Native', 'Expo', 'Health APIs', 'Real-time Chat', 'Geolocation'],
    link: '#',
  },
  {
    number: '02',
    title: 'Algorithm Visualizer',
    description:
      'Interactive graph and tree algorithm visualizer with an Excalidraw-inspired UI. Watch sorting algorithms, pathfinding, and tree traversals come to life with smooth animations. Educational tool for developers learning data structures.',
    tags: ['React', 'Canvas API', 'Algorithms', 'Animation', 'TypeScript'],
    link: '#',
  },
  {
    number: '03',
    title: 'AI Town',
    description:
      'An autonomous agent simulation where AI characters live their daily lives. Watch them make decisions, form relationships, and interact naturally. Exploring emergent behaviors and multi-agent systems through simulation.',
    tags: ['Next.js', 'AI/ML', 'WebGL', 'Simulation', 'LLMs'],
    link: '#',
  },
];

export default function WorkSection() {
  return (
    <section id="work" className="section">
      <div className="section-header reveal">
        <div className="section-label">Portfolio</div>
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">
          Building things that matter, one commit at a time
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project, i) => (
          <ProjectCard key={i} {...project} />
        ))}
      </div>
    </section>
  );
}
