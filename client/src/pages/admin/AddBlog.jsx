import { useState } from "react";
import axios from "axios";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import { getImageUrl } from "../../utils/imageHelper";
import "./AddBlog.css";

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

function AddBlog() {
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [status, setStatus] = useState("approved");
  const [content, setContent] = useState("");

  const generateSlug = (text) => {
    return text.toLowerCase().replace(/ /g, "-").replace(/[^\w-]+/g, "");
  };

  const uploadImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/upload`,
        formData
      );

      setImage(res.data.image);
    } catch (error) {
      console.error("Image upload error:", error);
    }
  };

  const addBlog = async (e) => {
    e.preventDefault();

    await axios.post(`${import.meta.env.VITE_API_URL}/api/blogs/add`, {
      title,
      slug,
      category,
      description,
      content,
      image,
      status,
    });

    alert("Blog Added Successfully");

    setTitle("");
    setSlug("");
    setCategory("");
    setDescription("");
    setContent("");
    setImage("");
    setStatus("approved");
  };

  return (
    <div className="add-blog-page">
      <h2 className="blog-title">Add Blogs</h2>

      <div className="blog-card">
        <form className="blog-form" onSubmit={addBlog}>
          <div className="blog-form-group">
            <label>Blog Image</label>

            <input className="blog-input" type="file" onChange={uploadImage} />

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
              className="blog-input"
              type="text"
              placeholder="Enter Your Title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setSlug(generateSlug(e.target.value));
              }}
            />
          </div>

          <div className="blog-form-group">
            <label>URL</label>

            <input className="blog-input" type="text" value={slug} readOnly />
          </div>

          <div className="blog-form-group">
            <label>Select Category</label>

            <select
              className="blog-input"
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
              className="blog-input"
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
                placeholder="Enter blog description..."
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
                placeholder="Write full blog article..."
              />
            </div>
          </div>

          <button className="add-blog-btn" type="submit">
            Add New Blogs
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddBlog;