import "../../styles/Project.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { ProjectText } from "./ProjectText";
import { ProjectCompany } from "./ProjectCompany";

export const Projects = () => {
  return (
    <section className="project-section" id="project">
      <div className="container">
        <div className="project-content">
          <ProjectText />
          <ProjectCompany />
        </div>
      </div>
    </section>
  );
};
