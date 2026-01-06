import { EducationAPI } from "../../api/EducationAPI";

export const EduDetails = () => {
  return (
    <div className="edu-timelime">
      {EducationAPI.map((edu, index) => (
        <div key={index} className={`edu-box ${edu.position}`}>
          <img className="vertical-img" src={edu.logo} alt={edu.standard} />
          <div className="text-box" data-aos="fade-up">
            {/* <div className="degree">
                    <a href="#">Certficate</a>
                  </div> */}
            <ul className="edu-right">
              <li>{edu.standard}</li>
              <li>{edu.stdname}</li>
              <li>{edu.batch}</li>
              <li>{edu.percentage}</li>
              <li>{edu.division}</li>
            </ul>
            <span
              className={
                edu.position === "leftBox"
                  ? "left-box-arrow"
                  : "right-box-arrow"
              }
            ></span>
          </div>
        </div>
      ))}
    </div>
  );
};
