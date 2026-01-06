import { FaPhoneVolume, FaLocationDot } from "react-icons/fa6";
import { IoMdMail } from "react-icons/io";

export const ContactDetail = () => {
  const handleBtnPhone = () => {
    window.open("tel://+91-9582833794", "_blank");
  };

  const handleBtnEmail = () => {
    window.open("mailto://javedmohammad485@gmail.com", "_blank");
  };

  const handleBtnLocation = () => {
    window.open("https://maps.app.goo.gl/DTwHMJEXEZ3uuZiX6", "_blank");
  };

  return (
    <div className="contact-box">
      <h2 data-aos="fade-up">Let's Work Together</h2>
      <p className="desc" data-aos="fade-up">
        Let’s build something great together!
        <br />
        Whether you’re looking for a skilled UI Developer to bring your ideas to
        life or just want to say hello, feel free to reach out — I’ll get back
        to you as soon as possible.
      </p>
      <div className="contact-detail" data-aos="fade-up">
        <div className="icons">
          <FaPhoneVolume className="icon" />
        </div>
        <div className="detail">
          <p>Phone</p>
          <div className="text" onClick={handleBtnPhone}>
            (+91) 9582833794
          </div>
        </div>
      </div>
      <div className="contact-detail" data-aos="fade-up">
        <div className="icons">
          <IoMdMail className="icon" />
        </div>
        <div className="detail">
          <p>email</p>
          <div className="text" onClick={handleBtnEmail}>
            javedmohammad485@gmail.com
          </div>
        </div>
      </div>
      <div className="contact-detail" data-aos="fade-up">
        <div className="icons">
          <FaLocationDot className="icon" />
        </div>
        <div className="detail">
          <p>Location</p>
          <div className="text" onClick={handleBtnLocation}>Delhi, India</div>
        </div>
      </div>
    </div>
  );
};
