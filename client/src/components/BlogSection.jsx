import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const BlogSection = () => {
  const [blogs, setBlogs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/blogs`)
      .then((res) => res.json())
      .then((data) => {
  const sorted = data.sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

  setBlogs(sorted.slice(0, 3));
});
  }, []);

  const handleClick = (blog) => {
    const slug = blog.title.toLowerCase().replace(/\s+/g, "-");
    navigate(`/blog/${slug}`);
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">

        {/* HEADER */}
        <div className="mb-10">
          <div className="w-12 h-1 bg-green-500 mb-2"></div>

          <h2 className="text-2xl md:text-3xl font-bold">
            Latest Blogs & Articles
          </h2>

          <p className="text-gray-500 text-sm">
            Stay updated with latest education trends
          </p>
        </div>

        {/* BLOG GRID */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <div
              key={blog._id}
              onClick={() => handleClick(blog)}
              className="bg-white rounded-xl shadow hover:shadow-xl transition cursor-pointer overflow-hidden"
            >
              {/* IMAGE */}
              <img
                src={
                  blog.image
                    ? blog.image.startsWith("/uploads")
                      ? `${import.meta.env.VITE_API_URL}${blog.image}`
                      : `${import.meta.env.VITE_API_URL}/uploads/${blog.image}`
                    : "https://via.placeholder.com/400x250"
                }
                alt={blog.title}
                className="w-full h-48 object-cover"
              />

              {/* CONTENT */}
              <div className="p-5">
                <h3 className="text-lg font-semibold mb-2 line-clamp-2">
                  {blog.title}
                </h3>

                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {blog.description}
                </p>

                <span className="text-green-600 font-medium text-sm">
                  Read More →
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default BlogSection;