import { RiArrowGoBackFill } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export const StrategySodaContent = () => {
  const [goback, setGoback] = useState("Go Back");
  const navigate = useNavigate();

  useEffect(() => {
    const updateGoback = () => {
      if (window.innerWidth < 768) {
        setGoback("");
      } else {
        setGoback("Go Back");
      }
    };
    updateGoback();
    window.addEventListener("resize", updateGoback);
    return () => window.removeEventListener("resize", updateGoback);
  }, []);

  return (
    <>
      <div className="heading_space">
        <h2 data-aos="fade-up">StrategySoda Marketing Agency</h2>
        <button onClick={() => navigate("/")}>
          <RiArrowGoBackFill className="back" />
          <span>{goback}</span>
        </button>
      </div>
      <p class="desc" data-aos="fade-up">
        During my Web Development Internship at StrategySoda Marketing Agency, I
        contributed to the design and development of multiple client websites,
        focusing on creating user-friendly, responsive, and visually appealing
        digital experiences. My work involved:
      </p>
      <ul class="para-list" data-aos="fade-up">
        <li>
          Designing intuitive layouts that improved user journeys and client
          engagement.
        </li>
        <li>
          Building responsive web pages for mobile, tablet, and desktop using
          the Bootstrap grid system.
        </li>
        <li>
          Styling modern landing pages, blogs, and service sections with clean
          and professional UI.
        </li>
        <li>
          Ensuring optimized performance and fast loading pages through
          efficient HTML/CSS coding.
        </li>
      </ul>
      <p data-aos="fade-up">
        This internship allowed me to strengthen my frontend development and
        UI/UX design skills while working in a fast-paced digital marketing
        environment. I learned how to balance creativity with client
        requirements, ensuring websites not only looked modern but also
        performed well across devices. This collection showcases multiple
        website design projects I created for StrategySoda, each focusing on
        different parts of the platform.
      </p>
    </>
  );
};
