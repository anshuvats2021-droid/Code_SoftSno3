import { Link } from "react-router-dom";

const BlogCard = ({ blog }) => {
  return (
    <div className="bg-white dark:bg-gray-800rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
      
      {/* Blog Image */}
      <img
        src={blog.image}
        alt={blog.title}
        className="w-full h-56 object-cover"
      />

      {/* Content */}
      <div className="p-5">

        {/* Category */}
        <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
          {blog.category}
        </span>

        {/* Title */}
        <h2 className="text-2xl font-bold text-gray-800 mt-3">
          {blog.title}
        </h2>

        {/* Description */}
        <p className="text-gray-600 mt-3">
          {blog.description}
        </p>

        {/* Author & Date */}
        <div className="flex justify-between items-center mt-5 text-gray-500 text-sm">
          <span>✍️ {blog.author}</span>
          <span>{blog.date}</span>
        </div>

        {/* Button */}
        <Link
          to={`/blog/${blog.id}`}
          className="block mt-6 bg-blue-600 hover:bg-blue-700 text-white text-center py-3 rounded-lg font-semibold transition duration-300"
        >
          Read More →
        </Link>

      </div>
    </div>
  );
};

export default BlogCard;