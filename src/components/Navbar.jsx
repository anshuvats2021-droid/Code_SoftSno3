import { useState } from "react";
import { NavLink } from "react-router-dom";
 import { useTheme } from "../context/ThemeContext";
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);


const { dark, setDark } = useTheme();
  const navLinkStyle = ({ isActive }) =>
    `transition duration-300 ${
      isActive
        ? "text-blue-600 font-semibold"
        : dark
        ? "text-white hover:text-blue-400"
        : "text-gray-700 hover:text-blue-600"
    }`;

  return (
    <nav
      className={`sticky top-0 z-50 shadow-md transition-all duration-300 ${
        dark ? "bg-gray-900" : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <NavLink
          to="/"
          className="text-3xl font-bold text-blue-600"
        >
          TechVerse
        </NavLink>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">

          <NavLink to="/" className={navLinkStyle}>
            Home
          </NavLink>

          <NavLink to="/blogs" className={navLinkStyle}>
            Blogs
          </NavLink>

          <NavLink to="/about" className={navLinkStyle}>
            About
          </NavLink>

          <NavLink to="/contact" className={navLinkStyle}>
            Contact
          </NavLink>

          {/* Dark Mode */}
          <button
            onClick={() => setDark(!dark)}
            className="bg-blue-400 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            {dark ? "☀️" : "🌙"}
          </button>

        </div>

        {/* Mobile Buttons */}
        <div className="md:hidden flex items-center gap-3">

          <button
            onClick={() => setDark(!dark)}
            className="bg-blue-600 text-white px-3 py-2 rounded-lg"
          >
            {dark ? "☀️" : "🌙"}
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`text-2xl ${dark ? "text-white" : "text-black"}`}
          >
            {menuOpen ? "✖" : "☰"}
          </button>

        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className={`md:hidden shadow-md ${
            dark ? "bg-gray-900" : "bg-white"
          }`}
        >
          <NavLink
            to="/"
            className={`block px-6 py-4 ${
              dark ? "text-white" : "text-gray-700"
            }`}
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>

          <NavLink
            to="/blogs"
            className={`block px-6 py-4 ${
              dark ? "text-white" : "text-gray-700"
            }`}
            onClick={() => setMenuOpen(false)}
          >
            Blogs
          </NavLink>

          <NavLink
            to="/about"
            className={`block px-6 py-4 ${
              dark ? "text-white" : "text-gray-700"
            }`}
            onClick={() => setMenuOpen(false)}
          >
            About
          </NavLink>

          <NavLink
            to="/contact"
            className={`block px-6 py-4 ${
              dark ? "text-white" : "text-gray-700"
            }`}
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </NavLink>
        </div>
      )}
    </nav>
  );
};

export default Navbar;