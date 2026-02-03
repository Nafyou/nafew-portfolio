import HobbyCard from '../components/HobbyCard';

const hobbies = [
  {
    image:
      'https://images.unsplash.com/photo-1522163182402-834f871fd851?w=800',
    title: '🧗 Rock Climbing',
    description:
      'Problem-solving on the wall. Climbing teaches me patience, strategy, and the value of incremental progress—skills that transfer directly to debugging code.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1551524164-687a55dd1126?w=800',
    title: '⛸️ Ice Skating',
    description:
      'Finding flow on ice. Skating is meditation in motion—teaching balance, grace under pressure, and the beauty of mastering fundamentals.',
  },
];

export default function HobbiesSection() {
  return (
    <section id="hobbies" className="section">
      <div className="section-header reveal">
        <div className="section-label">Beyond Code</div>
        <h2 className="section-title">When I'm Not Coding</h2>
        <p className="section-subtitle">Balance through movement and challenge</p>
      </div>

      <div className="hobbies-grid">
        {hobbies.map((hobby, i) => (
          <HobbyCard key={i} {...hobby} />
        ))}
      </div>
    </section>
  );
}
