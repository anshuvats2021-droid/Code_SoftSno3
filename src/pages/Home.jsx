import { useState } from "react";
import { useTheme } from "../context/ThemeContext";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import BlogCard from "../components/BlogCard";
import FeaturedBlogs from "../components/FeaturedBlogs";
import Footer from "../components/Footer";

import blogs from "../data/blogs";

const Home = () => {
  const { dark } = useTheme();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch = blog.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || blog.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div
      className={`min-h-screen transition-all duration-300 ${
        dark
          ? "bg-gray-900 text-white"
          : "bg-gray-50 text-black"
      }`}
    >
      <Navbar />

      <Hero />

      <FeaturedBlogs />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <CategoryFilter
          category={category}
          setCategory={setCategory}
        />

        <h2 className="text-4xl font-bold mb-10 text-center">
          Latest Blogs
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBlogs.length > 0 ? (
            filteredBlogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))
          ) : (
            <p className="text-center text-xl col-span-full">
              No blogs found.
            </p>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Home;