import { useState, useEffect } from "react";
import { FaSearch } from "react-icons/fa";
import { useNavigate, Link, useLocation } from "react-router-dom";
import logo from "../assets/logo-mycampus.png";

const RAW_API = import.meta.env.VITE_API_URL || "http://localhost:5000";
const API = RAW_API.endsWith("/api") ? RAW_API : `${RAW_API}/api`;

const Navbar = () => {
  const [showSearch, setShowSearch] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);

  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [streams, setStreams] = useState([]);
  const [activeStream, setActiveStream] = useState("");
  const [showMega, setShowMega] = useState(false);
  const [popularColleges, setPopularColleges] = useState([]);
  const [courses, setCourses] = useState([]);
  const [locations, setLocations] = useState([]);
  const [courseTypes, setCourseTypes] = useState({});
  const [mobileStream, setMobileStream] = useState("");
  const [mobileStep, setMobileStep] = useState("main");
  const [researchData, setResearchData] = useState([]);
  const [showResearchMega, setShowResearchMega] = useState(false);

  const location = useLocation();

  useEffect(() => {
    fetch(`${API}/research`)
      .then(async (res) => {
        if (!res.ok) {
          const text = await res.text();
          throw new Error(`Research API failed: ${res.status} ${text}`);
        }
        return res.json();
      })
      .then((data) => {
        setResearchData(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        console.error("Research fetch error:", err);
        setResearchData([]);
      });
  }, []);

  const groupedResearch = {
    services: researchData.filter((r) => r.category === "services"),
    formation: researchData.filter((r) => r.category === "formation"),
    module: researchData.filter((r) => r.category === "module"),
  };

  useEffect(() => {
    setShowMega(false);
    setShowResearchMega(false);
    setShowSearch(false);
  }, [location]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [menuOpen]);

  const loadStream = async (stream) => {
    try {
      setActiveStream(stream);
      setCourses([]);
      setLocations([]);

      const defaultState = "Uttarakhand";

      const menuRes = await fetch(
        `${API}/megamenu/stream/${encodeURIComponent(stream)}?state=${defaultState}`
      );
      const menuData = await menuRes.json();

      setPopularColleges(menuData.popular || []);

      const courseRes = await fetch(
        `${API}/colleges/courses/${encodeURIComponent(stream)}`
      );
      const courseData = await courseRes.json();

      setCourses(courseData || []);

      const map = {};
      courseData.forEach((c) => {
        map[c] = "University";
      });
      setCourseTypes(map);

      const locationRes = await fetch(
        `${API}/colleges/locations/${encodeURIComponent(stream)}`
      );
      const locationData = await locationRes.json();

      setLocations(locationData || []);
    } catch (err) {
      console.error("Mega menu error:", err);
    }
  };

  useEffect(() => {
    fetch(`${API}/colleges/streams`)
      .then((res) => res.json())
      .then((data) => {
        setStreams(data);

        if (data.length > 0) {
          setActiveStream(data[0].name);
          loadStream(data[0].name);
        }
      })
      .catch((err) => console.error("Streams fetch error:", err));
  }, []);

  const handleGlobalSearch = async () => {
    const term = searchTerm.trim();
    if (!term || searchLoading) return;

    try {
      setSearchLoading(true);

      const res = await fetch(
        `${API}/colleges/smart-search/${encodeURIComponent(term)}`
      );
      const data = await res.json();

      if (data?.route) {
        navigate(data.route);
      } else {
        navigate(`/universities?search=${encodeURIComponent(term)}`);
      }

      setSearchTerm("");
      setShowSearch(false);
      setMenuOpen(false);
      setMobileStep("main");
    } catch (error) {
      console.error("Global search error:", error);
      navigate(`/universities?search=${encodeURIComponent(term)}`);
    } finally {
      setSearchLoading(false);
    }
  };

  return (
    <>
      {/* TOP BAR */}
      <div className="fixed top-0 left-0 w-full h-[44px] z-40 bg-slate-600 text-white text-sm px-4 lg:px-12 flex justify-between items-center">
        <div className="flex gap-4 lg:gap-6">
          <span>📧 info@mycampusindia.com</span>
          <span className="hidden lg:block">📞 +91 8905167576</span>
        </div>

        <div className="hidden lg:flex gap-4">
          <span>f</span>
          <span>t</span>
          <span>in</span>
          <span>🌐 English</span>
        </div>
      </div>

      {/* MAIN NAVBAR */}
      <div className="fixed left-0 w-full z-50 top-[44px] bg-white shadow-md">
        <div className="relative flex items-center justify-between px-5 md:px-12 h-[70px]">
          {/* LOGO */}
          <Link to="/" className="flex items-center gap-2">
            <img
              src={logo}
              alt="logo"
              className="h-[40px] w-auto object-contain scale-350 origin-left"
            />
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden lg:flex gap-10 text-lg font-semibold tracking-wide absolute left-1/2 -translate-x-1/2 text-black">
            <Link to="/universities" className="hover:text-green-500 transition">
              University
            </Link>

            <Link to="/colleges" className="hover:text-green-500 transition">
              College
            </Link>

            <div
              onMouseEnter={() => setShowResearchMega(true)}
              onMouseLeave={() => setShowResearchMega(false)}
              className="relative cursor-pointer"
            >
              <span>Research</span>

              {showResearchMega && (
                <div className="absolute left-1/2 -translate-x-1/2 top-[95%] w-[1000px] bg-white shadow-2xl rounded-xl flex text-black border p-6">
                  <div className="flex-1">
                    <h3 className="font-semibold mb-3">Services</h3>
                    {groupedResearch.services.map((item) => (
                      <Link
                        key={item._id}
                        to={`/research/${item.slug}`}
                        className="block text-sm text-gray-600 hover:text-blue-600 mb-2"
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>

                  <div className="flex-1">
                    <h3 className="font-semibold mb-3">Thesis Formation</h3>
                    {groupedResearch.formation.map((item) => (
                      <Link
                        key={item._id}
                        to={`/research/${item.slug}`}
                        className="block text-sm text-gray-600 hover:text-blue-600 mb-2"
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>

                  <div className="flex-1">
                    <h3 className="font-semibold mb-3">Thesis Module</h3>
                    {groupedResearch.module.map((item) => (
                      <Link
                        key={item._id}
                        to={`/research/${item.slug}`}
                        className="block text-sm text-gray-600 hover:text-blue-600 mb-2"
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link to="/blogs" className="hover:text-green-500 transition">
              Blogs
            </Link>

            <div
              onMouseEnter={() => setShowMega(true)}
              onMouseLeave={() => setShowMega(false)}
              className="relative cursor-pointer"
            >
              <span>Locations</span>

              {showMega && (
                <div className="absolute left-1/2 -translate-x-1/2 top-[95%] w-[1100px] bg-white shadow-2xl rounded-xl flex text-black border p-2">
                  <div className="w-[260px] bg-gray-50 border-r max-h-[450px] overflow-y-auto rounded-l-xl">
                    {streams.map((s) => (
                      <div
                        key={s.name}
                        onMouseEnter={() => loadStream(s.name)}
                        className={`px-5 py-3 cursor-pointer font-medium transition ${
                          activeStream === s.name
                            ? "bg-green-100 text-green-800"
                            : "bg-white text-gray-800 hover:bg-green-50"
                        }`}
                      >
                        {s.name}
                      </div>
                    ))}
                  </div>

                  <div className="flex-1 p-8 grid grid-cols-2 gap-12">
                    <div>
                      <h3 className="font-semibold text-[15px] mb-3">
                        Colleges By Degrees
                      </h3>

                      {courses.length === 0 ? (
                        <p className="text-sm text-gray-400">Loading...</p>
                      ) : (
                        courses.slice(0, 5).map((course) => (
                          <Link
                            key={course}
                            to={`${
                              courseTypes[course] === "College"
                                ? "/colleges"
                                : "/universities"
                            }?course=${encodeURIComponent(course)}&stream=${encodeURIComponent(activeStream)}`}
                            className="block text-[14px] text-gray-600 hover:text-blue-600"
                          >
                            {course} colleges in India
                          </Link>
                        ))
                      )}

                      <Link
                        to={`/universities?stream=${encodeURIComponent(activeStream)}`}
                        className="block text-blue-600 text-[14px] mt-2"
                      >
                        View All
                      </Link>

                      <div className="mt-6">
                        <h3 className="font-semibold text-[15px] mb-3">
                          Colleges By Location
                        </h3>

                        {locations.length === 0 ? (
                          <p className="text-sm text-gray-400">Loading...</p>
                        ) : (
                          locations.slice(0, 5).map((loc) => (
                            <Link
                              key={loc}
                              to={`${
                                courseTypes[courses[0]] === "College"
                                  ? "/colleges"
                                  : "/universities"
                              }?location=${encodeURIComponent(loc)}&stream=${encodeURIComponent(activeStream)}`}
                              className="block text-[14px] text-gray-600 hover:text-blue-600"
                            >
                              {activeStream} Colleges in {loc}
                            </Link>
                          ))
                        )}

                        <Link
                          to={`${
                            courseTypes[courses[0]] === "College"
                              ? "/colleges"
                              : "/universities"
                          }?stream=${encodeURIComponent(activeStream)}`}
                          className="block text-blue-600 text-[14px] mt-2"
                        >
                          View All
                        </Link>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold text-[15px] mb-3">
                        Popular Colleges
                      </h3>

                      {popularColleges.map((c) => (
                        <Link
                          key={c._id}
                          to={
                            c.type === "University"
                              ? `/universities/${c.name.toLowerCase().replace(/\s+/g, "-")}`
                              : `/colleges/${c.name.toLowerCase().replace(/\s+/g, "-")}`
                          }
                          className="block text-[14px] text-gray-600 hover:text-blue-600"
                        >
                          {c.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT SIDE DESKTOP SEARCH */}
          <div className="hidden lg:flex items-center gap-3 ml-auto">
            {showSearch && (
              <input
                type="text"
                placeholder="Search anything..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleGlobalSearch()}
                className="w-[240px] border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-green-500"
                autoFocus
              />
            )}

            <button
              type="button"
              onClick={() => {
                if (showSearch && searchTerm.trim()) {
                  handleGlobalSearch();
                } else {
                  setShowSearch((prev) => !prev);
                }
              }}
              className="text-black hover:text-green-600 transition"
            >
              <FaSearch className="text-lg" />
            </button>
          </div>

          {/* MOBILE HAMBURGER */}
          <div
            className="lg:hidden text-2xl cursor-pointer ml-auto text-black"
            onClick={() => setMenuOpen(true)}
          >
            ☰
          </div>
        </div>

        {/* MOBILE MENU */}
        <div
          className={`lg:hidden fixed inset-0 z-50 ${
            menuOpen ? "block" : "hidden"
          }`}
        >
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => {
              setMenuOpen(false);
              setMobileStep("main");
            }}
          ></div>

          <div className="absolute top-0 left-0 w-full h-full bg-white p-5 overflow-y-auto transition-all duration-300">
            <div className="flex items-center justify-between mb-5">
              {mobileStep !== "main" && (
                <button
                  onClick={() => {
                    if (mobileStep === "details") {
                      setMobileStep("streams");
                    } else {
                      setMobileStep("main");
                    }
                  }}
                  className="text-lg font-semibold"
                >
                  ← Back
                </button>
              )}

              <img src={logo} alt="logo" className="h-10" />

              <button
                onClick={() => {
                  setMenuOpen(false);
                  setMobileStep("main");
                }}
                className="text-2xl"
              >
                ✕
              </button>
            </div>

            {mobileStep === "main" && (
              <div className="flex flex-col gap-4 text-lg font-semibold">
                <div className="mb-2 flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Search anything..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleGlobalSearch()}
                    className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleGlobalSearch}
                    className="bg-green-600 text-white px-3 py-2 rounded-lg"
                  >
                    <FaSearch />
                  </button>
                </div>

                <Link to="/universities" onClick={() => setMenuOpen(false)}>
                  University
                </Link>

                <Link to="/colleges" onClick={() => setMenuOpen(false)}>
                  College
                </Link>

                <button
                  onClick={() => setMobileStep("research")}
                  className="text-left w-full flex justify-between items-center py-1"
                >
                  <span>Research</span>
                  <span>→</span>
                </button>

                <Link to="/blogs" onClick={() => setMenuOpen(false)}>
                  Blogs
                </Link>

                <button
                  onClick={() => setMobileStep("streams")}
                  className="text-left w-full flex justify-between items-center"
                >
                  <span>Locations</span>
                  <span>→</span>
                </button>
              </div>
            )}

            {mobileStep === "streams" && (
              <div className="space-y-3">
                <h3 className="font-semibold text-lg">Select Stream</h3>

                {streams.map((s) => (
                  <div
                    key={s.name}
                    onClick={() => {
                      loadStream(s.name);
                      setMobileStream(s.name);
                      setMobileStep("details");
                    }}
                    className={`px-5 py-3 cursor-pointer font-medium transition ${
                      activeStream === s.name || mobileStream === s.name
                        ? "bg-green-100 text-green-800"
                        : "bg-white text-gray-800 hover:bg-green-50"
                    }`}
                  >
                    {s.name}
                  </div>
                ))}
              </div>
            )}

            {mobileStep === "research" && (
              <div className="space-y-6">
                <h3 className="font-semibold text-lg">Research</h3>

                <div className="bg-gray-50 rounded-xl p-4 border">
                  <h4 className="font-semibold text-gray-900 mb-3">Services</h4>
                  <div className="space-y-2">
                    {groupedResearch.services.length > 0 ? (
                      groupedResearch.services.map((item) => (
                        <Link
                          key={item._id}
                          to={`/research/${item.slug}`}
                          onClick={() => {
                            setMenuOpen(false);
                            setMobileStep("main");
                          }}
                          className="block text-sm text-gray-700 hover:text-green-600 transition py-1"
                        >
                          {item.title}
                        </Link>
                      ))
                    ) : (
                      <p className="text-sm text-gray-400">No services available</p>
                    )}
                  </div>
                </div>

                <div className="bg-gray-50 rounded-xl p-4 border">
                  <h4 className="font-semibold text-gray-900 mb-3">
                    Thesis Formation
                  </h4>
                  <div className="space-y-2">
                    {groupedResearch.formation.length > 0 ? (
                      groupedResearch.formation.map((item) => (
                        <Link
                          key={item._id}
                          to={`/research/${item.slug}`}
                          onClick={() => {
                            setMenuOpen(false);
                            setMobileStep("main");
                          }}
                          className="block text-sm text-gray-700 hover:text-green-600 transition py-1"
                        >
                          {item.title}
                        </Link>
                      ))
                    ) : (
                      <p className="text-sm text-gray-400">
                        No formation topics available
                      </p>
                    )}
                  </div>
                </div>

                <div className="bg-gray-50 rounded-xl p-4 border">
                  <h4 className="font-semibold text-gray-900 mb-3">
                    Thesis Module
                  </h4>
                  <div className="space-y-2">
                    {groupedResearch.module.length > 0 ? (
                      groupedResearch.module.map((item) => (
                        <Link
                          key={item._id}
                          to={`/research/${item.slug}`}
                          onClick={() => {
                            setMenuOpen(false);
                            setMobileStep("main");
                          }}
                          className="block text-sm text-gray-700 hover:text-green-600 transition py-1"
                        >
                          {item.title}
                        </Link>
                      ))
                    ) : (
                      <p className="text-sm text-gray-400">No modules available</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {mobileStep === "details" && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-2">Colleges By Degree</h3>
                  {courses.slice(0, 5).map((course) => (
                    <Link
                      key={course}
                      to={`/universities?course=${encodeURIComponent(course)}&stream=${encodeURIComponent(mobileStream)}`}
                      onClick={() => setMenuOpen(false)}
                      className="block text-sm text-gray-700 py-1"
                    >
                      {course} colleges in India
                    </Link>
                  ))}
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Colleges By Location</h3>
                  {locations.slice(0, 5).map((loc) => (
                    <Link
                      key={loc}
                      to={`/universities?location=${encodeURIComponent(loc)}&stream=${encodeURIComponent(mobileStream)}`}
                      onClick={() => setMenuOpen(false)}
                      className="block text-sm text-gray-700 py-1"
                    >
                      {mobileStream} Colleges in {loc}
                    </Link>
                  ))}
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Popular Colleges</h3>
                  {popularColleges.map((c) => (
                    <Link
                      key={c._id}
                      to={
                        c.type === "University"
                          ? `/universities/${c.name.toLowerCase().replace(/\s+/g, "-")}`
                          : `/colleges/${c.name.toLowerCase().replace(/\s+/g, "-")}`
                      }
                      onClick={() => setMenuOpen(false)}
                      className="block text-sm text-gray-700 py-1"
                    >
                      {c.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;