import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const RAW_API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const API = RAW_API.endsWith("/api") ? RAW_API : `${RAW_API}/api`;

const AdminResearch = () => {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const res = await axios.get(`${API}/research`);
      setData(res.data);
    } catch (err) {
      console.log("FETCH ERROR:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const deleteItem = async (id) => {
    if (!window.confirm("Delete this research?")) return;

    try {
      await axios.delete(`${API}/research/${id}`);
      fetchData();
    } catch (err) {
      console.log("DELETE ERROR:", err);
    }
  };

  return (
    <div className="p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold">Research Pages</h1>

        <button
          onClick={() => navigate("/admin/research/add")}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2.5 rounded-lg font-medium w-full sm:w-auto"
        >
          + Add Research
        </button>
      </div>

      <div className="space-y-4">
        {data.map((item) => (
          <div
            key={item._id}
            className="bg-white p-4 sm:p-5 rounded-xl shadow border border-gray-100"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="min-w-0">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 break-words">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500 mt-1 break-words">
                  {item.category}
                </p>
              </div>

              <div className="flex flex-col xs:flex-row sm:flex-row gap-2 sm:shrink-0 w-full sm:w-auto">
                <button
                  onClick={() => navigate(`/admin/research/edit/${item._id}`)}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium w-full sm:w-auto"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteItem(item._id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium w-full sm:w-auto"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminResearch;