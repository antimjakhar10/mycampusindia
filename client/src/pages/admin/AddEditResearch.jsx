import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const RAW_API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const API = RAW_API.endsWith("/api") ? RAW_API : `${RAW_API}/api`;

const AddEditResearch = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    category: "",
    description: "",
    content: "",
  });

  useEffect(() => {
    if (id) {
      fetchResearch();
    }
  }, [id]);

  const fetchResearch = async () => {
    try {
      const res = await axios.get(`${API}/research`);
      const found = res.data.find((item) => item._id === id);

      if (found) {
        setForm({
          title: found.title || "",
          category: found.category || "",
          description: found.description || "",
          content: found.content || "",
        });
      }
    } catch (err) {
      console.log("FETCH ERROR:", err);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    try {
      const slug = form.title
        .toLowerCase()
        .replace(/\//g, "-")
        .replace(/\s+/g, "-")
        .replace(/[^\w-]+/g, "");

      const payload = {
        ...form,
        slug,
      };

      if (id) {
        await axios.put(`${API}/research/${id}`, payload);
      } else {
        await axios.post(`${API}/research/add`, payload);
      }

      alert(`Research ${id ? "updated" : "added"} successfully ✅`);
      navigate("/admin/research");
    } catch (err) {
      console.log("SAVE ERROR:", err);
      alert("Something went wrong");
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">
        {id ? "Edit Research" : "Add Research"}
      </h1>

      <div className="bg-white p-6 rounded-xl shadow space-y-4">
        <input
          type="text"
          name="title"
          placeholder="Research Title"
          value={form.title}
          onChange={handleChange}
          className="w-full border p-3 rounded"
        />

        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          className="w-full border p-3 rounded"
        >
          <option value="">Select Category</option>
          <option value="services">Services</option>
          <option value="formation">Formation</option>
          <option value="module">Module</option>
        </select>

        <textarea
          name="description"
          placeholder="Short Description... You can also paste links like https://example.com"
          value={form.description}
          onChange={handleChange}
          rows="4"
          className="w-full border p-3 rounded"
        />

        <textarea
          name="content"
          placeholder="Full Content (HTML allowed). You can add links like <a href='https://example.com'>Visit</a>"
          value={form.content}
          onChange={handleChange}
          rows="12"
          className="w-full border p-3 rounded"
        />

        <button
          onClick={handleSubmit}
          className="bg-green-600 text-white px-6 py-2 rounded"
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default AddEditResearch;