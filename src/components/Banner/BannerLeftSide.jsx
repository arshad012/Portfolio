import { FaGithub, FaInstagram, FaFacebook, FaWhatsapp } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";
import { ReactTyped } from "react-typed";

export const BannerLeftSide = () => {
  const handleBtnGithub = () => {
    window.open("https://github.com/Javed485", "_blank");
  };

  const handleBtnLinkedin = () => {
    window.open("https://wbuttonedin.com/in/javed485", "_blank");
  };

  const handleBtnInstagram = () => {
    window.open("https://www.instagram.com/xplorer_javed/", "_blank");
  };

  const handleBtnFacebook = () => {
    window.open(
      "https://www.facebook.com/profile.php?id=100008373610638",
      "_blank"
    );
  };

  const handleBtnWhatsapp = () => {
    window.open("https://wa.me/+919582833794?text=Hi", "_blank");
  };

  return (
    <div className="left-content">
      <h2 className="banner-title" data-aos="fade-up">
        Hello, I'm
      </h2>
      <h1 data-aos="fade-up">Mohammad Javed</h1>
      <div className="job-title" data-aos="fade-up">
        <span className="text1">And I'm a </span>
        <span className="text2">
          <ReactTyped
            strings={["UI Developer", "Frontend Developer"]}
            typeSpeed={100}
            backSpeed={50}
            loop
          ></ReactTyped>
        </span>
      </div>
      <p data-aos="fade-up">
        I'm a passionate UI & Frontend Developer with a strong eye for design
        and detail, crafting responsive, user-friendly websites with smooth
        performance and clean code.
      </p>
      <div className="btn-group" data-aos="fade-up">
        <button onClick={handleBtnGithub}>
          <FaGithub className="icons" />
        </button>
        <button onClick={handleBtnLinkedin}>
          <FaLinkedinIn className="icons" />
        </button>
        <button onClick={handleBtnInstagram}>
          <FaInstagram className="icons" />
        </button>
        <button onClick={handleBtnFacebook}>
          <FaFacebook className="icons" />
        </button>
      </div>
      <div className="contact-btn" data-aos="fade-up">
        <button onClick={handleBtnWhatsapp} className="btn">
          Contact Me <FaWhatsapp className="whatsapp" />
        </button>
      </div>
    </div>
  );
};
