import { useEffect, useState } from "react";
import axios from "axios";
import "./AdminEnquiries.css";

const RAW_API = import.meta.env.VITE_API_URL || "http://localhost:5000";
const API = RAW_API.endsWith("/api") ? RAW_API : `${RAW_API}/api`;

function AdminEnquiries() {
  const [enquiries, setEnquiries] = useState([]);

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const fetchEnquiries = async () => {
    const res = await axios.get(`${API}/enquiries`);
    setEnquiries(res.data);
  };

  const deleteEnquiry = async (id) => {
    const confirmDelete = window.confirm("Delete this enquiry?");
    if (!confirmDelete) return;

    await axios.delete(`${API}/enquiries/${id}`);
    fetchEnquiries();
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`${API}/enquiries/status/${id}`, { status });
      fetchEnquiries();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="enquiry-page">
      <h1 className="page-title">Student Enquiries</h1>

      <div className="table-wrapper">
        <table className="enquiry-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Course / Service</th>
              <th>College / State</th>
              <th>Source</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {enquiries.length === 0 ? (
              <tr>
                <td colSpan="8" className="no-data">
                  No enquiries yet
                </td>
              </tr>
            ) : (
              enquiries.map((e) => (
                <tr key={e._id}>
                  <td>{e.name}</td>
                  <td>{e.email}</td>
                  <td>{e.phone}</td>
                  <td>{e.course || e.service || "-"}</td>
                  <td>{e.college || e.state || "-"}</td>
                  <td>{e.source || "college-form"}</td>

                  <td>
                    <select
                      value={e.status || "new"}
                      onChange={(ev) => updateStatus(e._id, ev.target.value)}
                      className="status-dropdown"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="converted">Converted</option>
                    </select>
                  </td>

                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => deleteEnquiry(e._id)}
                    >
                      Delete
                    </button>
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

export default AdminEnquiries;