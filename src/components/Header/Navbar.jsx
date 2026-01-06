import { Link } from "react-scroll";
import { useState } from "react";
import OutsideClickHandler from "react-outside-click-handler";

export const Navbar = ({ isActive, setMenuOpen }) => {
  const [activeLink, setActiveLink] = useState("");

  const navbarLink = [
    { id: "about", label: "About Me" },
    { id: "experience", label: "Experience" },
    { id: "project", label: "Projects" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
  ];

  const handleLinkClick = (linkName) => {
    setActiveLink(linkName);
    setMenuOpen(false);
  };

  return (
    <>
      <div className="logo">
        <Link to="home" smooth={true} duration={500} className="navbar-brand">
          <img
            className="logo-light"
            alt="Logo"
            src="/assets/images/others/logo.png"
          />
          <span>Portfolio</span>
        </Link>
      </div>
      <OutsideClickHandler onOutsideClick={() => setMenuOpen(false)}>
        <nav className={`main-menu ${isActive ? "active" : ""}`}>
          {navbarLink.map((navlink, i) => (
            <Link
              key={i}
              to={navlink.id}
              smooth={true}
              duration={500}
              className={activeLink === navlink.id ? "active" : ""}
              onClick={() => handleLinkClick(navlink.id)}
            >
              {navlink.label}
            </Link>
          ))}
        </nav>
      </OutsideClickHandler>
    </>
  );
};
