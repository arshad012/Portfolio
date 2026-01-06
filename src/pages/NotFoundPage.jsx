import "../styles/NotFound.css";
import { PageWrapper } from "../Layout/PageWrapper";
import { Particles } from "../components/Animation/ParticlesConfig";
import { RiArrowGoBackFill } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export const NotFoundPage = () => {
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
    <PageWrapper particles={Particles.pagenotfound}>
      <section>
        <div className="container">
          <div className="errorPage">
            <div className="errorBtn">
              <button onClick={() => navigate("/")}>
                <RiArrowGoBackFill className="back" />
                <span>{goback}</span>
              </button>
            </div>
            <div className="imgContent">
              <img src="assets/images/error-404.png" alt="Error Page" />
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};
