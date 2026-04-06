import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import TopCourses from "../components/TopCourses";
import StreamsSection from "../components/StreamsSection";
import StateCarousel from "../components/StateCarousel";
import BlogSection from "../components/BlogSection";
import PopupForm from "../components/PopupForm";
import bg1 from "../assets/iit-varanasi.jpg";
import bg2 from "../assets/NSIT.png";
import bg3 from "../assets/rice-university.avif";

const scrollToForm = () => {
  const el = document.getElementById("apply-form");
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
};

const steps = [
  "Register",
  "Select Course",
  "Fill Application",
  "Upload Documents",
  "Make Payment",
  "Admission Confirmed",
];

const HomePage = () => {
  const [search, setSearch] = useState("");
  const [activeStep, setActiveStep] = useState(2);
  const [colleges, setColleges] = useState([]);

  const images = [bg1, bg2, bg3];
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 3000); // 3 sec me change

    return () => clearInterval(interval);
  }, []);

  const navigate = useNavigate();

  const handleSearch = async () => {
    if (!search.trim()) return;

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/colleges/search/${search}`,
      );

      const data = await res.json();

      if (data.length === 0) {
        alert("No results found");
        return;
      }

      const query = search.toLowerCase();

      // ✅ exact OR close name match → direct detail page
      const exact = data.find((c) => c.name.toLowerCase().includes(query));

      if (exact) {
        const slug = exact.name.toLowerCase().replace(/\s+/g, "-");

        const url =
          exact.type === "College"
            ? `/colleges/${slug}`
            : `/universities/${slug}`;

        navigate(url);
        return;
      }

      // ✅ baaki sab → UNIVERSITY PAGE (IMPORTANT CHANGE)
      const first = data[0];

      const isCourse = first.courses?.some((c) =>
        c.toLowerCase().includes(query),
      );

      const isStream = first.streams?.some((s) =>
        s.toLowerCase().includes(query),
      );

      const isLocation = first.location?.toLowerCase().includes(query);

      if (isCourse) {
        navigate(`/universities?course=${search}`);
      } else if (isStream) {
        navigate(`/universities?stream=${search}`);
      } else if (isLocation) {
        navigate(`/universities?location=${search}`);
      } else {
        navigate(`/universities?search=${search}`);
      }
    } catch (err) {
      console.log(err);
      alert("Search error");
    }
  };

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/colleges`)
      .then((res) => res.json())
      .then((data) => setColleges(data));
  }, []);

  return (
    <div className="relative">
      <PopupForm />

      {/* HERO SECTION */}
      <div className="relative h-[420px] md:h-[520px] pt-[110px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt="bg"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/60"></div>

        {/* Content */}
        <div className="relative z-10 w-full px-4 text-center">
          {/* Heading */}
          <h1 className="text-white text-2xl md:text-4xl font-bold mb-4">
            Find Your Perfect College
          </h1>

          <p className="text-gray-200 text-sm md:text-lg mb-8">
            Explore top universities & courses across India
          </p>

          {/* Search Box */}
          <div className="flex w-full max-w-2xl mx-auto backdrop-blur-lg bg-white/90 rounded-xl overflow-hidden shadow-2xl border">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search colleges, universities..."
              className="flex-1 px-4 md:px-6 py-3 md:py-4 text-base md:text-lg outline-none bg-transparent"
            />

            <button
              onClick={handleSearch}
              className="bg-red-600 px-6 md:px-8 flex items-center justify-center text-white text-lg md:text-xl hover:bg-red-700 transition"
            >
              🔍
            </button>
          </div>
        </div>
      </div>

      {/* PROCESS SECTION */}
      <section className="py-12 md:py-20 bg-gray-100">
        <div className="max-w-7xl xl:max-w-[1400px] mx-auto text-center px-4">
          {/* Heading */}
          <h2 className="text-2xl md:text-4xl font-bold mb-4">
            Choosing the right college can be confusing
          </h2>

          <p className="text-gray-600 mb-10 md:mb-14 text-sm md:text-lg">
            We're here to guide you at every step of your college journey.
          </p>

          {/* Steps Wrapper */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-center gap-2 md:gap-3">
            {steps.map((step, index) => (
              <div
                key={index}
                className="flex flex-col md:flex-row items-center"
              >
                {/* STEP BOX */}
                <div
                  onClick={() => setActiveStep(index)}
                  className={`flex items-center justify-center gap-2 px-4 py-2 rounded-md border cursor-pointer transition text-sm w-[80%] max-w-[260px] md:w-auto md:max-w-none whitespace-nowrap
        ${
          index <= activeStep
            ? "bg-green-200 border-green-500 text-green-800"
            : "bg-gray-100 border-gray-300 text-gray-600"
        }`}
                >
                  <span>{index <= activeStep ? "✔" : "○"}</span>
                  <span className="font-medium text-center">{step}</span>
                </div>

                {/* CONNECTOR */}
                {index !== steps.length - 1 && (
                  <div className="w-[2px] h-2 md:h-[2px] md:w-5 bg-gray-300 my-1"></div>
                )}
              </div>
            ))}
          </div>
        </div>
        {/* MOBILE CTA BUTTONS */}
<div className="md:hidden flex justify-center gap-4 mt-6 px-4">
  
  {/* APPLY NOW */}
  <button
    onClick={scrollToForm}
    className="flex-1 bg-green-500 text-white py-3 rounded-lg font-semibold shadow-md hover:bg-green-600 transition"
  >
    Apply Now
  </button>

  {/* CALL NOW */}
  <a
    href="tel:+918905167576"
    className="flex-1 border border-green-500 text-green-600 py-3 rounded-lg font-semibold text-center shadow-sm hover:bg-green-50 transition"
  >
    Call Now
  </a>

</div>
      </section>

      <TopCourses
        onCourseSelect={(course) => {
          console.log("Selected Course:", course);
        }}
      />

      <StreamsSection />
      <StateCarousel />
      <BlogSection />
    </div>
  );
};

export default HomePage;
