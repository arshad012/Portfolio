import "../../styles/Education.css";
import { EduDetails } from "./EduDetails";

export const Education = () => {
  return (
    <section className="edu-section" id="education">
      <div className="container">
        <div className="edu-content">
          <h2 data-aos="fade-up">Education</h2>
          <EduDetails />
        </div>
      </div>
    </section>
  );
};
