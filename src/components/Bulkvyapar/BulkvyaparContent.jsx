import { RiArrowGoBackFill } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export const BulkvyaparContent = () => {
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
        <h2 data-aos="fade-up">Bulkvyapar Network B2B Platform</h2>
        <button onClick={() => navigate("/")}>
          <RiArrowGoBackFill className="back" />
          <span>{goback}</span>
        </button>
      </div>
      <p class="desc" data-aos="fade-up">
        BulkVyapar is a B2B marketplace where retailers source inventory in bulk
        from vetted suppliers. I worked on the frontend and UI/UX design,
        focusing on making the platform easy to use, fast, and accessible. I
        designed and built:
      </p>
      <ul class="para-list" data-aos="fade-up">
        <li>
          Designed user-friendly layouts to make browsing and ordering bulk
          products simple.
        </li>
        <li>
          Built responsive pages (mobile, tablet, desktop) using Bootstrap grid
          system.
        </li>
        <li>
          Styled clean product catalogs, supplier profiles, and dashboards with
          modern UI.
        </li>
        <li>
          Developed interactive features like dropdown menus, modals, and
          carousels with JavaScript.
        </li>
        <li>
          Focused on UI/UX best practices: consistency, accessibility, and
          smooth interactions.
        </li>
        <li>Ensured fast loading pages with optimized HTML/CSS code.</li>
      </ul>
      <p data-aos="fade-up">
        This collection showcases multiple website design projects I created for
        BulkVyapar, each focusing on different parts of the platform. My role
        was in UI/UX design, where I planned the layout, improved navigation,
        applied responsive design principles, and ensured accessibility. I
        focused on creating clean, modern, and user-friendly interfaces that
        make the platform easy to use for Users.
      </p>
    </>
  );
};
