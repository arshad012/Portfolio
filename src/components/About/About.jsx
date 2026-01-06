import "../../styles/About.css";
import { AboutLeftSide } from "./AboutLeftSide";
import { AboutRightSide } from "./AboutRightSide";

export const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="about-content">
          <AboutLeftSide />
          <AboutRightSide />
        </div>
      </div>
    </section>
  );
};
