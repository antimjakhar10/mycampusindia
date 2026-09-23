import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import DOMPurify from "dompurify";
import { getImageUrl } from "../utils/imageHelper";
import { renderTextWithLinks } from "../utils/textHelper";

function BlogDetail() {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/api/blogs`)
      .then((res) => {
        const found = res.data.find((b) => b.slug === slug);
        if (found) {
          setBlog(found);
        }
      })
      .catch((err) => console.error("Error fetching blog detail:", err));
  }, [slug]);

  const isHtmlContent = (value) => {
    if (!value || typeof value !== "string") return false;
    return /<\/?[a-z][\s\S]*>/i.test(value);
  };

  const renderRichText = (value, className = "") => {
  if (!value) return null;

  if (isHtmlContent(value)) {
    const cleanHtml = DOMPurify
      .sanitize(value)
      .replace(/&nbsp;/g, " ");

    return (
      <div
        className={className}
        dangerouslySetInnerHTML={{
          __html: cleanHtml,
        }}
      />
    );
  }

  return <div className={className}>{renderTextWithLinks(value)}</div>;
};

  if (!blog) {
    return <div className="text-center py-32 text-lg">Loading...</div>;
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-4 md:px-6 lg:px-8 pt-38 pb-20">
     <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center leading-tight tracking-tight text-gray-900 mb-8">{blog.title}</h1>

      <p className="text-sm text-gray-500 mb-6">
        Written by {blog.author || "Admin"} •{" "}
        {blog.createdAt ? new Date(blog.createdAt).toDateString() : ""}
      </p>

      <img
        src={getImageUrl(blog.image)}
        alt={blog.title}
        onError={(e) => {
          e.target.src = "https://via.placeholder.com/900x420?text=No+Image";
        }}
        className="w-full h-[420px] object-cover rounded-xl mb-10"
      />

      <div className="text-gray-700 text-lg leading-9 mb-8">
  {renderRichText(blog.description)}
</div>

      <div className="text-gray-800 text-lg leading-9">
  {renderRichText(blog.content)}
</div>
    </div>
  );
}

export default BlogDetail;