import "../../styles/Footer.css";
import { useState, useEffect } from "react";
import { FaArrowUpFromBracket } from "react-icons/fa6";

export const Footer = () => {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setShowScroll(true);
      } else {
        setShowScroll(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      <footer>
        <div className="container-fluid">
          <div className="footer-content">
            <h6>Copyright © 2025 | All rights reserved.</h6>
          </div>
        </div>
      </footer>

      {showScroll && (
        <div className="scroll-section">
          <div id="scrollToTopBtn" onClick={handleScrollToTop}>
            <FaArrowUpFromBracket className="uparrow" />
          </div>
        </div>
      )}
    </>
  );
};
