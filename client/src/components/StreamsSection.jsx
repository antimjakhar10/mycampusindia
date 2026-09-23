import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaStar, FaPhoneAlt } from "react-icons/fa";
import { getImageUrl } from "../utils/imageHelper";

const streams = [
  "View All",
  "Engineering",
  "Management",
  "Skill Developments",
  "Law",
  "Education",
  "Design",
];

const stripHtml = (html = "") => {
  if (!html) return "";
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
};

const getExcerpt = (html = "", maxLength = 95) => {
  const text = stripHtml(html);
  if (!text) return "Explore admission details, fees and courses.";
  return text.length > maxLength ? `${text.slice(0, maxLength).trim()}...` : text;
};

const StreamsSection = () => {
  const navigate = useNavigate();
  const [colleges, setColleges] = useState([]);
  const [activeStream, setActiveStream] = useState("View All");
  const [visibleCount, setVisibleCount] = useState(6);

  const filteredUniversities =
    activeStream === "View All"
      ? colleges
      : colleges.filter((uni) => uni.streams?.includes(activeStream));

  useEffect(() => {
    const fetchColleges = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/colleges`);
        const data = await res.json();
        setColleges(data);
      } catch (err) {
        console.error("Colleges fetch error:", err);
      }
    };

    fetchColleges();
  }, []);

  useEffect(() => {
    setVisibleCount(6);
  }, [activeStream]);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4">
          Most Selected Streams By Students
        </h2>

        <p className="text-center text-gray-600 mb-10">
          We offer you a brighter future
        </p>

        <div className="flex justify-center flex-wrap gap-4 mb-12">
          {streams.map((stream) => (
            <button
              key={stream}
              onClick={() => setActiveStream(stream)}
              className={`px-6 py-2 rounded-md border transition
                ${
                  activeStream === stream
                    ? "bg-blue-900 text-white border-blue-900"
                    : "border-gray-300 hover:bg-blue-100"
                }`}
            >
              {stream}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredUniversities.slice(0, visibleCount).map((uni) => {
            const ratings = [4.6, 4.7, 4.8];
            const hash = uni._id
              .split("")
              .reduce((acc, char) => acc + char.charCodeAt(0), 0);

            const rating = ratings[hash % ratings.length];
            const reviews = 80 + (hash % 120);

            const imageUrl = getImageUrl(uni.image);
            const slug = uni.name.toLowerCase().replace(/\s+/g, "-");

            const link =
              uni.type === "College"
                ? `/colleges/${slug}`
                : `/universities/${slug}`;

            return (
              <div
                key={uni._id}
                onClick={() => navigate(link)}
                className="bg-white rounded-xl shadow hover:shadow-xl transition p-6 cursor-pointer"
              >
                <div className="flex justify-between items-start gap-4">
                  <img
                    src={imageUrl}
                    alt={uni.name}
                    className="w-16 h-16 object-contain bg-gray-50 rounded"
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/80";
                    }}
                  />

                  <div className="text-right">
                    <div className="flex justify-end gap-1 text-yellow-400 text-sm">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <FaStar
                          key={star}
                          className={
                            star <= Math.floor(rating)
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }
                        />
                      ))}
                    </div>

                    <div className="text-xs text-gray-500 mt-1">
                      <span className="font-semibold text-gray-700">
                        {rating}
                      </span>{" "}
                      ({reviews} reviews)
                    </div>
                  </div>
                </div>

                <h3 className="text-xl font-semibold mt-4 mb-2">
                  {uni.name}
                </h3>

                <p className="text-sm text-gray-500 mb-2">
                  📍 {uni.location}
                </p>

                <p className="text-gray-600 text-sm mb-4 h-[44px] overflow-hidden leading-5">
                  {getExcerpt(uni.description, 100)}
                </p>

                <div className="flex justify-center items-center gap-3 mt-4">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(link);
                    }}
                    className="bg-blue-900 text-white text-xs px-4 py-1.5 rounded"
                  >
                    View Details
                  </button>

                  <button className="bg-gray-200 text-gray-800 text-xs px-4 py-1.5 rounded">
                    Enquiry Now
                  </button>

                  <button className="bg-green-500 text-white text-xs px-4 py-1.5 rounded flex items-center gap-1 hover:bg-green-600 transition">
                    <FaPhoneAlt size={12} />
                    Call Now
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {visibleCount < filteredUniversities.length && (
          <div className="text-center mt-10">
            <button
              onClick={() => setVisibleCount(visibleCount + 6)}
              className="px-8 py-3 bg-blue-900 text-white rounded-md hover:bg-blue-800 transition"
            >
              Show More
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default StreamsSection;