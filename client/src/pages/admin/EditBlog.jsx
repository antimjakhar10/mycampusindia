import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import { getImageUrl } from "../../utils/imageHelper";
import "./EditBlog.css";

const quillModules = {
  toolbar: [
    [{ header: [1, 2, 3, false] }],
    ["bold", "italic", "underline", "strike"],
    [{ list: "ordered" }, { list: "bullet" }],
    [{ color: [] }, { background: [] }],
    [{ align: [] }],
    ["link", "blockquote", "code-block"],
    ["clean"],
  ],
};

const quillFormats = [
  "header",
  "bold",
  "italic",
  "underline",
  "strike",
  "list",
  "bullet",
  "color",
  "background",
  "align",
  "link",
  "blockquote",
  "code-block",
];

function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");
  const [status, setStatus] = useState("approved");

  const generateSlug = (text) => {
    return text.toLowerCase().replace(/ /g, "-").replace(/[^\w-]+/g, "");
  };

  const fetchBlog = async () => {
    const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/blogs/${id}`);

    setTitle(res.data.title || "");
    setSlug(res.data.slug || "");
    setCategory(res.data.category || "");
    setDescription(res.data.description || "");
    setContent(res.data.content || "");
    setImage(res.data.image || "");
    setStatus(res.data.status || "approved");
  };

  useEffect(() => {
    fetchBlog();
  }, []);

  const uploadImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    const res = await axios.post(`${import.meta.env.VITE_API_URL}/upload`, formData);
    setImage(res.data.image);
  };

  const updateBlog = async (e) => {
    e.preventDefault();

    await axios.put(`${import.meta.env.VITE_API_URL}/api/blogs/${id}`, {
      title,
      slug,
      category,
      description,
      content,
      image,
      status,
    });

    alert("Blog Updated Successfully");
    navigate("/admin/blogs");
  };

  return (
    <div className="edit-blog-page">
      <h2>Edit Blog</h2>

      <div className="edit-blog-card">
        <form onSubmit={updateBlog}>
          <div className="blog-form-group">
            <label>Blog Image</label>

            <input type="file" onChange={uploadImage} />

            {image && (
              <img
                src={getImageUrl(image)}
                alt="Blog Preview"
                className="blog-preview"
                onError={(e) => {
                  e.target.src =
                    "https://via.placeholder.com/300x180?text=No+Image";
                }}
              />
            )}
          </div>

          <div className="blog-form-group">
            <label>Title</label>

            <input
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setSlug(generateSlug(e.target.value));
              }}
            />
          </div>

          <div className="blog-form-group">
            <label>Slug</label>

            <input value={slug} onChange={(e) => setSlug(e.target.value)} />
          </div>

          <div className="blog-form-group">
            <label>Select Category</label>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">Select Category</option>
              <option>UG PG</option>
              <option>Engineering</option>
              <option>MBA</option>
            </select>
          </div>

          <div className="blog-form-group">
            <label>Status</label>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="approved">Approved</option>
              <option value="pending">Pending</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          <div className="blog-form-group">
            <label>Description</label>
            <div className="quill-wrapper">
              <ReactQuill
                theme="snow"
                value={description}
                onChange={setDescription}
                modules={quillModules}
                formats={quillFormats}
                placeholder="Enter description..."
              />
            </div>
          </div>

          <div className="blog-form-group">
            <label>Blog Content</label>
            <div className="quill-wrapper quill-lg">
              <ReactQuill
                theme="snow"
                value={content}
                onChange={setContent}
                modules={quillModules}
                formats={quillFormats}
                placeholder="Edit full blog article..."
              />
            </div>
          </div>

          <button className="update-btn">Update Blog</button>
        </form>
      </div>
    </div>
  );
}

export default EditBlog;