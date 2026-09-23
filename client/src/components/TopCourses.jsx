import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const TopCourses = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("colleges");
  const [categories, setCategories] = useState([]);

  const HOME_LIMIT = 20;
const visibleCategories = categories.slice(0, HOME_LIMIT);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
  });

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/colleges/streams`)
      .then((res) => res.json())
      .then((data) => {
        console.log("STREAMS DATA:", data);

        const formatted = (data || []).map((item) => ({
          name: item.name,
          count: item.colleges + " Colleges",
          icon: "📚",
        }));

        setCategories(formatted);
      })
      .catch((err) => console.log(err));
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/api/enquiries/add`, {
        ...form,
        source: "Homepage",
      });

      alert("Enquiry submitted successfully");

      setForm({
        name: "",
        email: "",
        phone: "",
        course: "",
      });
    } catch (err) {
      console.log(err);
      alert("Error submitting enquiry");
    }
  };

  return (
    <section  className="py-20 bg-[#f8fafc]">
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 md:px-12">
        <div className="grid lg:grid-cols-3 gap-14 items-start">
          {/* LEFT */}
          <div className="lg:col-span-2 w-full">
            <div className="mb-8">
              <div className="w-14 h-1 bg-green-500 mb-4"></div>

              <h2 className="text-2xl md:text-4xl font-bold text-gray-800 whitespace-nowrap">
                Browse for future
              </h2>

              <p className="text-gray-600 mt-3 text-lg">
                Search engine for students, parents, and education industry
                players who are seeking information.
              </p>
            </div>

            {/* Tabs */}
            <div className="flex gap-4 mb-8">
              {["universities", "colleges", "courses"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2 rounded border text-sm capitalize transition
                  ${
                    activeTab === tab
                      ? "bg-green-500 text-white border-green-500"
                      : "bg-white text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* GRID */}
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 px-1">
              {visibleCategories.map((item, index) => (
                <div
                  key={index}
                  onClick={() =>
                    navigate(
                      `/universities?stream=${encodeURIComponent(item.name)}`,
                    )
                  }
                  className="bg-white border rounded-xl p-3 hover:shadow-lg transition cursor-pointer flex flex-col justify-between h-[100px] md:h-auto w-full"
                >
                  {/* TITLE (TOP in mobile) */}
                  <p className="font-semibold text-sm text-gray-800 md:mb-0 md:mr-2">
                    {item.name}
                  </p>

                  {/* BOTTOM ROW */}
                  <div className="flex items-center gap-2">
                    {/* ICON */}
                    <div className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center bg-green-50 rounded-lg text-green-600 text-sm md:text-lg">
                      {item.icon}
                    </div>

                    {/* COUNT */}
                    <p className="text-xs text-gray-500">{item.count}</p>
                  </div>
                </div>
              ))}
            </div>

            {categories.length > HOME_LIMIT && (
  <div className="text-center mt-10">
    <button
      onClick={() => navigate("/universities")}
      className="px-8 py-3 rounded-lg bg-green-500 text-white font-semibold hover:bg-green-600 transition"
    >
      View All Universities →
    </button>
  </div>
)}
          </div>

          {/* RIGHT FORM */}
          <div id="apply-form" className="bg-white rounded-2xl border-2 border-green-500 p-8 sticky top-24 shadow-md w-full max-w-md ml-auto">
            <h3 className="text-2xl font-semibold mb-2 text-center">
              Register Now To Apply
            </h3>

            <p className="text-gray-500 text-sm text-center mb-6">
              Get details and latest updates
            </p>

            <div className="space-y-4">
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="w-full border rounded px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                placeholder="Enter Full Name"
              />

              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                className="w-full border rounded px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                placeholder="Enter Email Address"
              />

              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className="w-full border rounded px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                placeholder="Enter Mobile Number"
              />

              <input
                name="course"
                value={form.course}
                onChange={handleChange}
                className="w-full border rounded px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                placeholder="Course Interested In"
              />

              <button
                onClick={handleSubmit}
                className="w-full bg-green-500 text-white py-3 rounded font-semibold text-lg hover:bg-green-600 transition"
              >
                Submit
              </button>

              <p className="text-xs text-gray-400 text-center">
                By submitting this form, you accept our Terms & Privacy policy
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopCourses;
