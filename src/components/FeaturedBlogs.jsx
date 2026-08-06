import { Link } from "react-router-dom";
import blogs from "../data/blogs";

const FeaturedBlogs = () => {
  const featured = blogs.slice(0, 2);

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <h2 className="text-4xl font-bold mb-8 text-center">
        🔥 Featured Blogs
      </h2>

      <div className="grid md:grid-cols-2 gap-8">
        {featured.map((blog) => (
          <div
            key={blog.id}
            className="relative rounded-2xl overflow-hidden shadow-xl group"
          >
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-80 object-cover group-hover:scale-105 transition duration-500"
            />

            <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-6 text-white">
              <span className="bg-blue-600 px-3 py-1 rounded-full text-sm w-fit">
                {blog.category}
              </span>

              <h3 className="text-3xl font-bold mt-4">
                {blog.title}
              </h3>

              <p className="mt-3">
                {blog.description}
              </p>

              <Link
                to={`/blog/${blog.id}`}
                className="mt-5 bg-white text-black px-5 py-3 rounded-lg w-fit font-semibold hover:bg-gray-200"
              >
                Read Article →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  
  );
  <section className="max-w-7xl mx-auto px-6 py-12">
  <h2 className="text-4xl font-bold mb-8 text-center">
    Latest Blogs
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
    {blogs.slice(0, 6).map((blog) => (
      <BlogCard key={blog.id} blog={blog} />
    ))}
  </div>
</section>
};

export default FeaturedBlogs;