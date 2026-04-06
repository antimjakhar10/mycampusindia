import "./StateCarousel.css";

const states = [
  { name: "India", icon: "🏛️" },
  { name: "Delhi", icon: "🏙️" },
  { name: "Haryana", icon: "🌾" },
  { name: "Punjab", icon: "🌽" },
  { name: "Himachal Pradesh", icon: "🏔️" },
  { name: "Uttar Pradesh", icon: "🕌" },
  { name: "Rajasthan", icon: "🏜️" },
  { name: "Gujarat", icon: "🏯" },
  { name: "Maharashtra", icon: "🏢" },
  { name: "Madhya Pradesh", icon: "🌳" },
  { name: "Bihar", icon: "🏫" },
  { name: "West Bengal", icon: "🌉" },
  { name: "Karnataka", icon: "🏛️" },
  { name: "Tamil Nadu", icon: "🛕" },
  { name: "Telangana", icon: "🏙️" },
  { name: "Andhra Pradesh", icon: "🌊" },
  { name: "Kerala", icon: "🌴" },
  { name: "Goa", icon: "🏖️" },
  { name: "Chandigarh", icon: "🏙️" },
  { name: "Jharkhand", icon: "🌳" },
  { name: "Odisha", icon: "🏝️" },
  { name: "Assam", icon: "🌿" },
  { name: "Chhattisgarh", icon: "🌲" },
  { name: "Uttarakhand", icon: "🏔️" },
  { name: "Sikkim", icon: "⛰️" },
  { name: "Meghalaya", icon: "🌧️" },
];

const StateCarousel = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 overflow-hidden">

        {/* HEADER */}
        <div className="mb-6">
          <div className="w-12 h-1 bg-green-500 mb-2"></div>

          <h2 className="text-2xl md:text-3xl font-bold">
            Top colleges State Wise
          </h2>

          <p className="text-gray-500 text-sm">
            Choose the best future for yourself.
          </p>
        </div>

        {/* 🔥 ROW 1 */}
        <div className="overflow-hidden mb-6">
          <div className="marquee gap-6">
            {[...states, ...states].map((state, index) => (
              <div
                key={index}
                className="min-w-[180px] bg-green-50 rounded-xl p-5 text-center shadow hover:shadow-md transition"
              >
                <div className="text-5xl mb-2">{state.icon}</div>

                <h3 className="text-sm font-medium text-gray-700">
                  {state.name}
                </h3>
              </div>
            ))}
          </div>
        </div>

        {/* 🔥 ROW 2 (reverse) */}
        <div className="overflow-hidden">
          <div className="marquee-reverse gap-6">
            {[...states, ...states].map((state, index) => (
              <div
                key={index}
                className="min-w-[180px] bg-green-50 rounded-xl p-5 text-center shadow hover:shadow-md transition"
              >
                <div className="text-5xl mb-2">{state.icon}</div>

                <h3 className="text-sm font-medium text-gray-700">
                  {state.name}
                </h3>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default StateCarousel;