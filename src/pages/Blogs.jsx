import { useState } from "react";
import BlogCard from "../components/BlogCard";
import blogs from "../data/blogs";
import { useTheme } from "../context/ThemeContext";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const Blogs = () => {
  const { dark } = useTheme(); // ✅ Hook inside component

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [visible, setVisible] = useState(3);

  const categories = [
    "All",
    ...new Set(blogs.map((blog) => blog.category)),
  ];

  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch = blog.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || blog.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Navbar />

      <div
        className={`min-h-screen transition-colors duration-300 ${
          dark
            ? "bg-gray-900 text-white"
            : "bg-gray-50 text-black"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-10">
          <h1 className="text-5xl font-bold text-center mb-10">
            All Blogs
          </h1>

          {/* Search */}
          <input
            type="text"
            placeholder="Search blogs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={`w-full rounded-xl px-5 py-4 text-lg outline-none border
              ${
                dark
                  ? "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
                  : "bg-white border-gray-300 text-black"
              }`}
          />

          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setCategory(cat);
                  setVisible(3);
                }}
                className={`px-5 py-2 rounded-full transition ${
                  category === cat
                    ? "bg-blue-600 text-white"
                    : dark
                    ? "bg-gray-700 text-white hover:bg-gray-600"
                    : "bg-gray-200 hover:bg-gray-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Blog Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {filteredBlogs
              .slice(0, visible)
              .map((blog) => (
                <BlogCard key={blog.id} blog={blog} />
              ))}
          </div>

          {/* Load More */}
          {visible < filteredBlogs.length && (
            <div className="text-center mt-12">
              <button
                onClick={() => setVisible((prev) => prev + 3)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl"
              >
                Load More
              </button>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Blogs;