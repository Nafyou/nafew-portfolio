export default function ProjectCard({ number, title, description, tags, link }) {
  return (
    <div className="project-card reveal">
      <div className="project-video">
        <div className="video-placeholder">
          <div className="play-icon"></div>
          <div className="video-text">Project Demo</div>
        </div>
      </div>
      <div className="project-content">
        <div className="project-header">
          <div className="project-number">{number}</div>
        </div>
        <h3 className="project-title">{title}</h3>
        <p className="project-description">{description}</p>
        <div className="project-tags">
          {tags.map((tag, i) => (
            <span key={i} className="tag">
              {tag}
            </span>
          ))}
        </div>
        <a href={link} className="project-link">
          View Project →
        </a>
      </div>
    </div>
  );
}
