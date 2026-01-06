import "../../styles/Experience.css";
import { Bulkvyapar } from "./Bulkvyapar";
import { StrategySoda } from "./StrategySoda";
import { ItsCollege } from "./ItsCollege";

export const Experience = () => {
  return (
    <section className="exp-section" id="experience">
      <div className="container">
        <div className="exp-content">
          <h2 data-aos="fade-up">Experiences</h2>
          <div className="exp-contain">
            <Bulkvyapar />

            {/* Path Line */}
            <div className="timeline">
              <div className="logo">
                <div className="corner top-right"></div>
              </div>
              <div className="col-8">
                <hr />
              </div>
              <div className="logo">
                <div className="corner left-bottom"></div>
              </div>
            </div>

            <StrategySoda />

            {/* Path Line */}
            <div className="timeline">
              <div className="logo">
                <div className="corner right-bottom"></div>
              </div>
              <div className="col-8">
                <hr />
              </div>
              <div className="logo">
                <div className="corner top-left"></div>
              </div>
            </div>

            <ItsCollege />
          </div>
        </div>
      </div>
    </section>
  );
};
