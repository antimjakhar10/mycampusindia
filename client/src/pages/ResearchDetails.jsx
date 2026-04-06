import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import "./ResearchDetails.css";

const RAW_API = import.meta.env.VITE_API_URL || "http://localhost:5000";
const API = RAW_API.endsWith("/api") ? RAW_API : `${RAW_API}/api`;

const ResearchDetail = () => {
  const { slug } = useParams();

  const [data, setData] = useState(null);
  const [services, setServices] = useState([]);
  const [states, setStates] = useState([]);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    state: "",
  });

  useEffect(() => {
    fetch(`${API}/research/${slug}`)
      .then((res) => res.json())
      .then(setData);

    fetch(`${API}/research`)
      .then((res) => res.json())
      .then(setServices);

    fetch(`${API}/colleges/states/all`)
      .then((res) => res.json())
      .then(setStates);
  }, [slug]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

 const handleSubmit = async () => {
  try {
    await fetch(`${API}/enquiries/add`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: form.name,
        phone: form.phone,
        email: form.email,
        service: form.service,
        state: form.state,
        source: slug,
      }),
    });

    alert("Enquiry Submitted ✅");

    setForm({
      name: "",
      phone: "",
      email: "",
      service: "",
      state: "",
    });
  } catch (err) {
    console.log(err);
    alert("Something went wrong");
  }
};

  if (!data) return <div className="pt-32 text-center">Loading...</div>;

  return (
    <div className="pt-24">

      {/* 🔥 HERO SECTION */}
      <div className="bg-gradient-to-r from-green-50 via-white to-green-50 py-14 px-4">

        <div className="max-w-6xl mx-auto text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            {data.title}
          </h1>
          <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
            {data.description}
          </p>
        </div>

        {/* FORM CARD */}
        <div className="max-w-6xl mx-auto bg-white/80 backdrop-blur-md shadow-lg rounded-xl p-6 border border-gray-100">

          <h2 className="text-lg font-semibold text-center mb-6 text-gray-700">
            Enquire Now
          </h2>

          <div className="grid md:grid-cols-5 gap-4">

            <input
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              className="bg-white border border-gray-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-400 outline-none"
            />

            <select
              name="service"
              value={form.service}
              onChange={handleChange}
              className="bg-white border border-gray-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-400 outline-none"
            >
              <option value="">Select Service</option>
              {services.map((s) => (
                <option key={s._id}>{s.title}</option>
              ))}
            </select>

            <input
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              className="bg-white border border-gray-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-400 outline-none"
            />

            <input
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              className="bg-white border border-gray-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-400 outline-none"
            />

            <select
              name="state"
              value={form.state}
              onChange={handleChange}
              className="bg-white border border-gray-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-400 outline-none"
            >
              <option value="">Select State</option>
              {states.map((s, i) => (
                <option key={i}>{s}</option>
              ))}
            </select>

          </div>

          <div className="text-center mt-6">
            <button
              onClick={handleSubmit}
              className="bg-green-500 hover:bg-green-600 text-white px-10 py-3 rounded-lg font-semibold shadow-md transition"
            >
              Submit Enquiry
            </button>
          </div>

        </div>
      </div>

      {/* 🔥 CONTENT SECTION */}
      <div className="bg-gray-50 py-12 px-4">

        <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-md p-8">
  <h2 className="text-2xl font-bold mb-4">
    {data.title}
  </h2>

  <div
    className="research-content text-gray-700 leading-relaxed"
    dangerouslySetInnerHTML={{ __html: data.content }}
  />
</div>

      </div>

    </div>
  );
};

export default ResearchDetail;