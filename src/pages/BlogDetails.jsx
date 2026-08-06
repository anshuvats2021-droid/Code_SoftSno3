import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { useTheme } from "../context/ThemeContext";

import blogs from "../data/blogs";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const BlogDetails = () => {
  const { id } = useParams();
  const { dark } = useTheme();

  const blog = blogs.find((item) => item.id === Number(id));

  const [likes, setLikes] = useState(0);
  const [saved, setSaved] = useState(false);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);

  if (!blog) {
    return (
      <>
        <Navbar />

        <div
          className={`min-h-screen flex justify-center items-center ${
            dark ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
          }`}
        >
          <h1 className="text-4xl font-bold">
            Blog Not Found 😔
          </h1>
        </div>

        <Footer />
      </>
    );
  }

  const relatedBlogs = blogs.filter(
    (item) =>
      item.category === blog.category &&
      item.id !== blog.id
  );

  const handleComment = () => {
    if (!comment.trim()) return;

    setComments([...comments, comment]);
    setComment("");
  };

  return (
    <>
      <Navbar />

      <div
        className={`min-h-screen transition duration-300 ${
          dark ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
        }`}
      >
        {/* Hero Image */}

        <div className="w-full h-[420px]">
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Main Card */}

        <div
          className={`max-w-5xl mx-auto rounded-3xl shadow-xl p-10 -mt-24 relative mb-16 ${
            dark ? "bg-gray-800" : "bg-white"
          }`}
        >
          <Link
            to="/blogs"
            className="text-blue-500 font-semibold hover:underline"
          >
            ← Back to Blogs
          </Link>

          <span className="inline-block mt-6 bg-blue-600 text-white px-4 py-2 rounded-full">
            {blog.category}
          </span>

          <h1 className="text-5xl font-bold mt-5">
            {blog.title}
          </h1>

          <div
            className={`flex gap-6 mt-5 ${
              dark ? "text-gray-300" : "text-gray-500"
            }`}
          >
            <span>✍️ {blog.author}</span>
            <span>📅 {blog.date}</span>
            <span>⏱️ 5 min read</span>
          </div>

          <p
            className={`mt-10 text-lg leading-9 whitespace-pre-line ${
              dark ? "text-gray-200" : "text-gray-700"
            }`}
          >
            {blog.content}
          </p>

          {/* Buttons */}

          <div className="flex gap-4 mt-10">
            <button
              onClick={() => setLikes(likes + 1)}
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl"
            >
              ❤️ Like ({likes})
            </button>

            <button
              onClick={() => setSaved(!saved)}
              className="bg-yellow-400 hover:bg-yellow-500 px-6 py-3 rounded-xl"
            >
              {saved ? "⭐ Saved" : "🔖 Bookmark"}
            </button>
          </div>

          {/* Comments */}

          <div className="mt-16">
            <h2 className="text-3xl font-bold mb-5">
              Comments
            </h2>

            <textarea
              rows={5}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write your comment..."
              className={`w-full rounded-xl p-4 border ${
                dark
                  ? "bg-gray-700 border-gray-600 text-white"
                  : "bg-white border-gray-300"
              }`}
            />

            <button
              onClick={handleComment}
              className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl"
            >
              Post Comment
            </button>

            <div className="mt-8">
              {comments.length === 0 ? (
                <p>No comments yet.</p>
              ) : (
                comments.map((item, index) => (
                  <div
                    key={index}
                    className={`rounded-xl p-5 mb-4 ${
                      dark ? "bg-gray-700" : "bg-gray-100"
                    }`}
                  >
                    💬 {item}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Related Blogs */}

          <div className="mt-20">
            <h2 className="text-3xl font-bold mb-8">
              Related Articles
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              {relatedBlogs.map((item) => (
                <Link
                  key={item.id}
                  to={`/blog/${item.id}`}
                  className={`rounded-xl overflow-hidden hover:shadow-xl transition ${
                    dark ? "bg-gray-700" : "bg-white"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-56 object-cover"
                  />

                  <div className="p-5">
                    <h3 className="text-2xl font-bold">
                      {item.title}
                    </h3>

                    <p className="mt-3">
                      {item.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default BlogDetails;