import "../../styles/Technology.css";
import { TextPart } from "./TextPart";
import { TechIcons } from "./TechIcons";
import { TechAnimation } from "./TechAnimation";

export const Technology = () => {
  return (
    <section className="tech-section">
      <div className="container">
        <div className="tech-content">
          <TextPart />
          <TechIcons />
          <TechAnimation />
        </div>
      </div>
    </section>
  );
};
