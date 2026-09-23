import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { FaEdit, FaTrash } from "react-icons/fa";
import { getImageUrl } from "../../utils/imageHelper";
import "./AdminCollegeList.css";

const NO_IMAGE = "https://via.placeholder.com/120x80?text=No+Image";

function AdminCollegeList() {
  const [search, setSearch] = useState("");
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchColleges();
  }, []);

  const fetchColleges = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/colleges/all`
      );
      setColleges(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.log("FETCH COLLEGES ERROR:", err);
    } finally {
      setLoading(false);
    }
  };

  const filteredColleges = useMemo(() => {
    const q = search.toLowerCase().trim();

    if (!q) return colleges;

    return colleges.filter((college) =>
      `${college.name || ""} ${college.location || ""} ${college.status || ""}`
        .toLowerCase()
        .includes(q)
    );
  }, [colleges, search]);

  const deleteCollege = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this college?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/api/colleges/${id}`);

      setColleges((prev) => prev.filter((college) => college._id !== id));
    } catch (err) {
      console.log("DELETE ERROR:", err);
      alert("Delete failed");
    }
  };

  const updateStatus = async (id, newStatus) => {
    const oldColleges = colleges;

    setColleges((prev) =>
      prev.map((college) =>
        college._id === id ? { ...college, status: newStatus } : college
      )
    );

    try {
      await axios.put(
        `${import.meta.env.VITE_API_URL}/api/colleges/status/${id}`,
        { status: newStatus }
      );
    } catch (err) {
      console.log("STATUS UPDATE ERROR:", err);
      setColleges(oldColleges);
      alert("Status update failed");
    }
  };

  return (
    <div className="admin-college-list">
      <h1>All Universities/Colleges</h1>

      <input
        className="search-input"
        placeholder="Search college..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="table-wrapper">
        <table className="college-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Location</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" className="empty-cell">
                  Loading...
                </td>
              </tr>
            ) : filteredColleges.length === 0 ? (
              <tr>
                <td colSpan="5" className="empty-cell">
                  No colleges found
                </td>
              </tr>
            ) : (
              filteredColleges.map((college) => (
                <tr key={college._id}>
                  <td>
                    <img
                      src={college.image ? getImageUrl(college.image) : NO_IMAGE}
                      className="college-img"
                      alt={college.name || "College"}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = NO_IMAGE;
                      }}
                    />
                  </td>

                  <td>{college.name || "-"}</td>
                  <td>{college.location || "-"}</td>

                  <td>
                    <select
                      value={college.status || "pending"}
                      onChange={(e) =>
                        updateStatus(college._id, e.target.value)
                      }
                      className={`status-select ${
                        college.status || "pending"
                      }`}
                    >
                      <option value="pending">Pending</option>
                      <option value="approved">Approved</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </td>

                  <td>
                    <div className="action-buttons">
                      <Link to={`/admin/edit/${college._id}`}>
                        <button className="edit-btn" type="button">
                          <FaEdit />
                        </button>
                      </Link>

                      <button
                        className="delete-btn"
                        type="button"
                        onClick={() => deleteCollege(college._id)}
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminCollegeList;