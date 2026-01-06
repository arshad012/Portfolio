import "../../styles/Header.css";
import { Navbar } from "./Navbar";
import { NavbarPDF } from "./NavbarPDF";
import { MenuBar } from "./MenuBar";
import { useState } from "react";

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleToggleMenu = () => setMenuOpen((prev) => !prev);

  return (
    <header className="header-top-fixed">
      <div className="container">
        <div className="navbar">
          <Navbar isActive={menuOpen} setMenuOpen={setMenuOpen} />
          <NavbarPDF />
          <MenuBar menu={menuOpen} toggleMenu={handleToggleMenu} />
        </div>
      </div>
    </header>
  );
};
