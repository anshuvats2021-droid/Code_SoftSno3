import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

const Hero = () => {
  const { dark } = useTheme();

  return (
    <section
      className={`transition-all duration-300 ${
        dark
          ? "bg-gradient-to-r from-gray-900 via-gray-800 to-black text-white"
          : "bg-gradient-to-r from-gray-500 via-cyan-400 to-indigo-600 text-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-28 text-center">
        <h1 className="text-5xl md:text-6xl font-bold leading-tight">
          Read.
          <span className="text-yellow-300"> Learn.</span>
          Build.
        </h1>

        <p className="mt-6 text-lg md:text-xl max-w-3xl mx-auto">
          Discover the latest blogs on React, JavaScript, AI,
          CSS, Tailwind CSS and Web Development.
        </p>

        <Link
          to="/blogs"
          className="inline-block mt-10 bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold shadow-lg hover:bg-yellow-300 hover:text-black hover:scale-105 transition-all duration-300"
        >
          Explore Blogs →
        </Link>
      </div>
    </section>
  );
};

export default Hero;