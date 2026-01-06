import { TechnologyAPI } from "../../api/TechnologyAPI";

export const TechIcons = () => {
  return (
    <div className="tech-list" data-aos="fade-up">
      {TechnologyAPI.map((tech) => (
        <div key={tech.id} className="tech-bar">
          <div className="tech-item">
            <div className="iconBox">
              <div className="icon">{tech.icon}</div>
            </div>
            <h3>{tech.iconText}</h3>
          </div>
        </div>
      ))}
    </div>
  );
};
