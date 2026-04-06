import { useState, useEffect } from "react";
import axios from "axios";

const PopupForm = () => {
  const [show, setShow] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
  });

  useEffect(() => {
    const alreadyShown = sessionStorage.getItem("popupShown");

    if (!alreadyShown) {
      setTimeout(() => {
        setShow(true);
        sessionStorage.setItem("popupShown", "true");
      }, 1500); // 1.5 sec baad open
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
  `${import.meta.env.VITE_API_URL}/api/enquiries/add`,
  form
);

      alert("Enquiry submitted!");
      setShow(false);
    } catch (err) {
      alert("Error submitting form");
    }
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      
      <div className="bg-white p-6 rounded-xl w-[90%] max-w-md relative">

        {/* CLOSE */}
        <button
          onClick={() => setShow(false)}
          className="absolute top-2 right-3 text-xl"
        >
          ✕
        </button>

        <h2 className="text-xl font-bold mb-4 text-center">
          Get Free Counselling 🎓
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            placeholder="Your Name"
            className="border w-full p-3 rounded"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            type="email"
            placeholder="Email"
            className="border w-full p-3 rounded"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <input
            type="text"
            placeholder="Phone Number"
            className="border w-full p-3 rounded"
            value={form.phone}
            onChange={(e) =>
              setForm({ ...form, phone: e.target.value })
            }
          />

          <input
            type="text"
            placeholder="Course Interested"
            className="border w-full p-3 rounded"
            value={form.course}
            onChange={(e) =>
              setForm({ ...form, course: e.target.value })
            }
          />

          <button className="bg-green-600 text-white w-full py-3 rounded">
            Submit
          </button>

        </form>
      </div>
    </div>
  );
};

export default PopupForm;