import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { FaSun } from "react-icons/fa";
import { IoIosMoon } from "react-icons/io";
import { FaDownload } from "react-icons/fa6";

export const NavbarPDF = () => {
  const [themes, setThemes] = useState(false);
  const [cvText, setCVText] = useState("Download CV");

  useEffect(() => {
    if (themes) {
      document.body.classList.add("light");
    } else {
      document.body.classList.remove("light");
    }
  }, [themes]);

  useEffect(() => {
    const updateCVText = () => {
      if (window.innerWidth < 992) {
        setCVText("CV");
      } else {
        setCVText("Download CV");
      }
    };
    updateCVText();
    window.addEventListener("resize", updateCVText);
    return () => window.removeEventListener("resize", updateCVText);
  }, []);

  const handleBtnDownload = () => {
    window.open("assets/pdf/JavedResume.pdf", "_blank");
  };
  return (
    <>
      <div className="right-menu">
        <div className="vertical-line"></div>
        <div className="day-night">
          <input
            type="checkbox"
            className="checkbox"
            id="checkbox"
            checked={themes}
            onChange={(e) => setThemes(e.target.checked)}
          />
          <label htmlFor="checkbox" className="checkbox-label">
            <FaSun color="black" />
            <IoIosMoon color="black" />
            <span className="ball"></span>
          </label>
        </div>

        <div className="cv-btn">
          <button className="pf-btn" onClick={handleBtnDownload}>
            <span>{cvText}</span>
            <FaDownload style={{ fontSize: "1rem" }} />
          </button>
        </div>
      </div>
    </>
  );
};
