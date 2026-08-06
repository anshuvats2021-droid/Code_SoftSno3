import { useTheme } from "../context/ThemeContext";

const Footer = () => {
  const { dark } = useTheme();

  return (
    <footer
      className={`py-10 transition-all duration-300 ${
        dark
          ? "bg-black text-white"
          : "bg-gray-900 text-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold">
          TechVerse
        </h2>

        <p className="mt-4 text-gray-300">
          Learn • Code • Inspire
        </p>

        <p className="mt-8 text-gray-400">
          © 2026 TechVerse. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;