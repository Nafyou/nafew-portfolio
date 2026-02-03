import { useEffect, useRef } from 'react';

const particles = [
  { size: 80, color: 'rgba(255,107,53,0.4)', top: '20%', left: '10%' },
  { size: 120, color: 'rgba(255,164,91,0.3)', top: '60%', left: '80%' },
  { size: 60, color: 'rgba(255,203,119,0.5)', top: '40%', left: '70%' },
  { size: 100, color: 'rgba(157,92,99,0.3)', top: '80%', left: '20%' },
  { size: 70, color: 'rgba(255,107,53,0.4)', top: '15%', left: '85%' },
];

export default function AnimatedBackground() {
  const particlesRef = useRef([]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;

      particlesRef.current.forEach((particle, index) => {
        if (particle) {
          const speed = (index + 1) * 0.5;
          const xOffset = (x - 0.5) * 50 * speed;
          const yOffset = (y - 0.5) * 50 * speed;
          particle.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
        }
      });
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <div className="gradient-bg" />
      <div className="particles-container">
        {particles.map((p, i) => (
          <div
            key={i}
            ref={(el) => (particlesRef.current[i] = el)}
            className="particle"
            style={{
              width: p.size,
              height: p.size,
              background: `radial-gradient(circle, ${p.color}, transparent)`,
              top: p.top,
              left: p.left,
            }}
          />
        ))}
      </div>
    </>
  );
}
