import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-[#F1E0D6] fixed top-0 left-0 w-full shadow-md z-50">
      <ul className="flex justify-around items-center py-4">
        
        <NavLink
          to="/weight"
          className={({ isActive }) =>
            `px-4 py-2 rounded-xl text-lg font-semibold transition-all duration-300 
            ${isActive ? "bg-[#F8D7C9] scale-110 shadow-md" : "hover:scale-105"}`
          }
        >
          Weight
        </NavLink>

        <NavLink
          to="/height"
          className={({ isActive }) =>
            `px-4 py-2 rounded-xl text-lg font-semibold transition-all duration-300 
            ${isActive ? "bg-[#F9EEA8] scale-110 shadow-md" : "hover:scale-105"}`
          }
        >
          Height
        </NavLink>

        <NavLink
          to="/speed"
          className={({ isActive }) =>
            `px-4 py-2 rounded-xl text-lg font-semibold transition-all duration-300 
            ${isActive ? "bg-[#DDF7E3] scale-110 shadow-md" : "hover:scale-105"}`
          }
        >
          Speed
        </NavLink>

        <NavLink
          to="/bpm"
          className={({ isActive }) =>
            `px-4 py-2 rounded-xl text-lg font-semibold transition-all duration-300 
            ${isActive ? "bg-[#F6C5E1] scale-110 shadow-md" : "hover:scale-105"}`
          }
        >
          BPM
        </NavLink>

      </ul>
    </nav>
  );
};

export default Navbar;
