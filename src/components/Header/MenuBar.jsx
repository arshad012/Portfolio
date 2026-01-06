import { FaBars, FaTimes } from "react-icons/fa";

export const MenuBar = ({ menu, toggleMenu }) => {
  return (
    <div id="toggle-menu" onClick={toggleMenu}>
      {menu ? <FaTimes /> : <FaBars />}
    </div>
  );
};
