import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import UniversityCard from "../components/UniversityCard";
import contactBg from "../assets/bgImage.png";

const UniversityList = () => {
  const [sort, setSort] = useState("");
  const [search, setSearch] = useState("");
  const [total, setTotal] = useState(0);
  const [universities, setUniversities] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [courses, setCourses] = useState([]);
  const [streams, setStreams] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedStream, setSelectedStream] = useState("");
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const [page, setPage] = useState(1);
  const perPage = 6;

  const [searchParams] = useSearchParams();

  useEffect(() => {
    const courseParam = searchParams.get("course");
    const streamParam = searchParams.get("stream");
    const locationParam = searchParams.get("location");
    const searchParam = searchParams.get("search");

    if (courseParam) setSelectedCourse(courseParam);
    if (streamParam) setSelectedStream(streamParam);
    if (locationParam) setSelectedState(locationParam);
    if (searchParam) setSearch(searchParam);
  }, [searchParams]);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/courses`)
      .then((res) => res.json())
      .then((data) => setCourses(data));

    fetch(`${import.meta.env.VITE_API_URL}/api/colleges/streams`)
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.map((item) => item.name);
        setStreams(formatted);
      });
  }, []);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/colleges`)
      .then((res) => res.json())
      .then((data) => {
        const universities = data.filter((u) => !u.type || u.type === "University");

        setUniversities(universities);
        setFiltered(universities);
        setTotal(universities.length);

        const uniqueStates = [
          ...new Set(
            universities
              .map((u) => {
                const parts = u.location?.split(",");
                return parts.length > 1 ? parts[1].trim() : parts[0]?.trim();
              })
              .filter(Boolean)
          ),
        ];

        setStates(uniqueStates);
      });
  }, []);

  useEffect(() => {
    if (!selectedState) {
      setCities([]);
      return;
    }

    const filteredCities = [
      ...new Set(
        universities
          .filter((u) => u.location?.includes(selectedState))
          .map((u) => {
            const parts = u.location?.split(",");
            return parts.length > 1 ? parts[0].trim() : null;
          })
          .filter(Boolean)
      ),
    ];

    setCities(filteredCities);
  }, [selectedState, universities]);

  useEffect(() => {
    let result = universities;
    const lowerSearch = search.trim().toLowerCase();

    if (lowerSearch) {
      result = result.filter((u) => {
        return (
          u.name?.toLowerCase().includes(lowerSearch) ||
          u.location?.toLowerCase().includes(lowerSearch) ||
          u.description?.toLowerCase().includes(lowerSearch) ||
          u.streams?.some((s) => String(s).toLowerCase().includes(lowerSearch)) ||
          u.courses?.some((c) => String(c).toLowerCase().includes(lowerSearch))
        );
      });
    }

    if (selectedCourse) {
      result = result.filter((u) =>
        u.courses?.some((c) =>
          String(c).toLowerCase().includes(selectedCourse.toLowerCase())
        )
      );
    }

    if (selectedStream) {
      result = result.filter((u) =>
        u.streams?.some(
          (s) => s?.trim().toLowerCase() === selectedStream.trim().toLowerCase()
        )
      );
    }

    if (selectedState) {
      result = result.filter((u) => u.location?.includes(selectedState));
    }

    if (selectedCity) {
      result = result.filter((u) => u.location?.includes(selectedCity));
    }

    if (sort === "name") {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sort === "location") {
      result = [...result].sort((a, b) => a.location.localeCompare(b.location));
    }

    setFiltered(result);
    setTotal(result.length);
    setPage(1);
  }, [
    search,
    selectedCourse,
    selectedStream,
    selectedState,
    selectedCity,
    sort,
    universities,
  ]);

  const start = (page - 1) * perPage;
  const paginated = filtered.slice(start, start + perPage);
  const totalPages = Math.ceil(filtered.length / perPage);

  const getPageNumbers = () => {
  const pages = [];

  if (totalPages <= 5) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);

    if (page > 3) pages.push("...");

    const startPage = Math.max(2, page - 1);
    const endPage = Math.min(totalPages - 1, page + 1);

    for (let i = startPage; i <= endPage; i++) pages.push(i);

    if (page < totalPages - 2) pages.push("...");

    pages.push(totalPages);
  }

  return pages;
};

  return (
    <div className="bg-gray-100 pt-[115px]">
      <div
        className="h-[260px] bg-cover bg-center flex flex-col items-center justify-center relative px-4"
        style={{ backgroundImage: `url(${contactBg})` }}
      >
        <div className="absolute inset-0 bg-black/20"></div>

        <div className="relative text-center text-white">
          <h1 className="text-2xl md:text-3xl font-bold mb-6">
            University Available Now
          </h1>

          <input
            type="text"
            placeholder="Search university..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-[420px] px-5 py-3 rounded-lg bg-white/80 border border-white/50 shadow-md text-gray-800 placeholder-gray-500 backdrop-blur-sm"
          />
        </div>
      </div>

      <div className="flex justify-between items-center px-4 mt-4 md:hidden">
        <button
          onClick={() => setShowFilters(true)}
          className="bg-gray-200 px-4 py-2 rounded-md font-medium"
        >
          Filters ⚙️
        </button>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border px-3 py-2 rounded-md"
        >
          <option value="">Sort</option>
          <option value="name">Name</option>
          <option value="location">Location</option>
        </select>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 py-10 px-4">
        <div className="hidden md:block md:col-span-1 space-y-6 md:sticky md:top-28">
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-bold mb-3">COURSES</h3>

            <div className="max-h-[200px] overflow-y-auto space-y-2">
              {courses.map((course) => (
                <label key={course._id} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="course"
                    value={course.name}
                    checked={selectedCourse === course.name}
                    onChange={() => setSelectedCourse(course.name)}
                  />
                  <span>{course.name}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="bg-white p-4 rounded shadow mt-6">
            <h3 className="font-bold mb-3">STREAM</h3>

            <div className="max-h-[200px] overflow-y-auto space-y-2">
              {streams.map((stream, index) => (
                <label key={index} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="stream"
                    value={stream}
                    checked={selectedStream === stream}
                    onChange={() => setSelectedStream(stream)}
                  />
                  <span>{stream}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="bg-white p-4 rounded shadow mt-6">
            <h3 className="font-bold mb-3">STATE</h3>

            <div className="max-h-[200px] overflow-y-auto space-y-2">
              {states.map((state, index) => (
                <label key={index} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="state"
                    checked={selectedState === state}
                    onChange={() => setSelectedState(state)}
                  />
                  <span>{state}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="bg-white p-4 rounded shadow mt-6">
            <h3 className="font-bold mb-3">CITY</h3>

            <div className="max-h-[200px] overflow-y-auto space-y-2">
              {cities.map((city, index) => (
                <label key={index} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="city"
                    checked={selectedCity === city}
                    onChange={() => setSelectedCity(city)}
                  />
                  <span>{city}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="md:col-span-3 space-y-6">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3 mb-6">
            <p className="text-gray-600 text-sm md:text-base">
              Showing {paginated.length} of {total} Institutions
            </p>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="hidden md:block border px-3 py-2 rounded w-full md:w-auto"
            >
              <option value="">Sort by</option>
              <option value="name">Name</option>
              <option value="location">Location</option>
            </select>
          </div>

          {paginated.map((uni) => (
            <UniversityCard key={uni._id} uni={uni} />
          ))}

          {totalPages > 1 && (
  <div className="flex gap-2 justify-center pt-10 flex-wrap items-center">
    <button
      onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
      disabled={page === 1}
      className={`px-4 py-2 border rounded font-medium ${
        page === 1
          ? "bg-gray-100 text-gray-400 cursor-not-allowed"
          : "bg-white hover:bg-gray-100 text-gray-700"
      }`}
    >
      Prev
    </button>

    {getPageNumbers().map((item, index) =>
      item === "..." ? (
        <span key={`dots-${index}`} className="px-2 py-2 text-gray-500">
          ...
        </span>
      ) : (
        <button
          key={item}
          onClick={() => setPage(item)}
          className={`px-4 py-2 border rounded font-medium ${
            page === item
              ? "bg-blue-600 text-white border-blue-600"
              : "bg-white hover:bg-gray-100 text-gray-700"
          }`}
        >
          {item}
        </button>
      )
    )}

    <button
      onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
      disabled={page === totalPages}
      className={`px-4 py-2 border rounded font-medium ${
        page === totalPages
          ? "bg-gray-100 text-gray-400 cursor-not-allowed"
          : "bg-white hover:bg-gray-100 text-gray-700"
      }`}
    >
      Next
    </button>
  </div>
)}
        </div>
      </div>

      {showFilters && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setShowFilters(false)}
          ></div>

          <div className="absolute left-0 top-0 h-full w-[80%] max-w-[320px] bg-white p-5 overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Filters</h2>
              <button onClick={() => setShowFilters(false)}>✕</button>
            </div>

            <div className="bg-white p-4 rounded shadow">
              <h3 className="font-bold mb-3">COURSES</h3>
              <div className="max-h-[200px] overflow-y-auto space-y-2">
                {courses.map((course) => (
                  <label key={course._id} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="course"
                      value={course.name}
                      checked={selectedCourse === course.name}
                      onChange={() => setSelectedCourse(course.name)}
                    />
                    <span>{course.name}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="bg-white p-4 rounded shadow mt-6">
              <h3 className="font-bold mb-3">STREAM</h3>
              <div className="max-h-[200px] overflow-y-auto space-y-2">
                {streams.map((stream, index) => (
                  <label key={index} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="stream"
                      value={stream}
                      checked={selectedStream === stream}
                      onChange={() => setSelectedStream(stream)}
                    />
                    <span>{stream}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="bg-white p-4 rounded shadow mt-6">
              <h3 className="font-bold mb-3">STATE</h3>
              <div className="max-h-[200px] overflow-y-auto space-y-2">
                {states.map((state, index) => (
                  <label key={index} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="state"
                      checked={selectedState === state}
                      onChange={() => setSelectedState(state)}
                    />
                    <span>{state}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="bg-white p-4 rounded shadow mt-6">
              <h3 className="font-bold mb-3">CITY</h3>
              <div className="max-h-[200px] overflow-y-auto space-y-2">
                {cities.map((city, index) => (
                  <label key={index} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="city"
                      checked={selectedCity === city}
                      onChange={() => setSelectedCity(city)}
                    />
                    <span>{city}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UniversityList;