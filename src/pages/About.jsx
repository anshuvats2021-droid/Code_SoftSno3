import React from "react";
import { useTheme } from "../context/ThemeContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const About = () => {
  const { dark } = useTheme();

  return (
    <>
      <Navbar />

      <div
        className={`min-h-screen transition-all duration-300 ${
          dark ? "bg-gray-900 text-white" : "bg-gray-50 text-black"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h1 className="text-5xl font-bold text-center mb-8">
            About TechVerse
          </h1>

          <p className="text-lg leading-8 text-center max-w-3xl mx-auto">
            TechVerse is a modern blogging platform where developers can
            explore the latest trends in Web Development, React, JavaScript,
            CSS, AI, Cloud Computing, Cyber Security and many more technologies.
          </p>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default About;