import { RiArrowGoBackFill } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export const ReactjsContent = () => {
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
        <h2 data-aos="fade-up">React Js Projects</h2>
        <button onClick={() => navigate("/")}>
          <RiArrowGoBackFill className="back" />
          <span>{goback}</span>
        </button>
      </div>
      <p class="desc" data-aos="fade-up">
        A collection of beginner to intermediate React.js projects built to
        practice component-based architecture, state management, routing, and
        API integration.
        <br />
        This collection is designed for learners and aspiring developers who
        want to strengthen their understanding of modern frontend development
        through hands-on experience. Each project focuses on a specific React
        concept or technique—such as managing dynamic data with React Router for
        navigation between multiple views and pages or creating reusable
        components to build scalable applications.
        <br />
        While some projects rely on external API integration, where data is
        fetched from external sources and dynamically displayed within the
        application, while others use basic CSS frameworks to enhance styling
        and layout. Regardless of the tools used, the main focus remains on
        implementing the core logic entirely in React.js to build a strong
        understanding of modern frontend development principles.
      </p>
    </>
  );
};
