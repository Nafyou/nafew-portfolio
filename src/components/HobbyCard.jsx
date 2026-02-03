export default function HobbyCard({ image, title, description }) {
  return (
    <div className="hobby-card reveal">
      <div
        className="hobby-image"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('${image}')`,
        }}
      />
      <div className="hobby-content">
        <h3 className="hobby-title">{title}</h3>
        <p className="hobby-description">{description}</p>
      </div>
    </div>
  );
}
