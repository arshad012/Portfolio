import { RiArrowGoBackFill } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export const JavascriptContent = () => {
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
        <h2 data-aos="fade-up">JavaScript Projects</h2>
        <button onClick={() => navigate("/")}>
          <RiArrowGoBackFill className="back" />
          <span>{goback}</span>
        </button>
      </div>
      <p class="desc" data-aos="fade-up">
        A collection of beginner to intermediate level JavaScript projects built
        to practice DOM manipulation, API usage, and local storage.
        <br />
        This collection is designed specifically with beginners in mind. Each
        project focuses on a specific concept or technique—such as updating the
        content of a webpage using the Document Object Model (DOM), retrieving
        live data from external services using APIs, or saving user data in the
        browser using localStorage.
        <br />
        No frameworks or libraries were used—just pure —to focus on the
        fundamentals. Whether it's building a to-do list or working with APIs,
        each project offers a practical way to apply core concepts and
        strengthen development skills.
      </p>
    </>
  );
};
