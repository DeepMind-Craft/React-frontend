function TrendingAcademy() {
  return (
    <section className="px-4 md:px-10 lg:px-20 py-12 bg-black text-white">
      <p className="text-purple-400 text-sm mb-2 text-center lg:text-left">
        TOP RATED PROGRAMS
      </p>

      <div className="flex flex-col lg:flex-row justify-between items-center gap-4 mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-center lg:text-left">
          Trending in the Academy
        </h2>
        <p className="text-cyan-400 cursor-pointer text-sm md:text-base">
          View All Courses →
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

        {/* Card 1 */}
        <div className="w-full bg-[#0d1325] rounded-2xl p-5">
          <div className="h-36 bg-purple-900 rounded-xl mb-4"></div>

          <p className="text-cyan-400 text-sm">TECHNOLOGY</p>
          <h3 className="text-lg md:text-xl font-bold mt-2">
            Advanced Cybersecurity Fundamentals
          </h3>

          <p className="text-yellow-400 mt-2">$89</p>

          <button className="mt-4 bg-cyan-500 px-4 py-2 rounded-lg">
            Unlock
          </button>
        </div>

        {/* Card 2 */}
        <div className="w-full bg-[#0d1325] rounded-2xl p-5">
          <div className="h-36 bg-pink-900 rounded-xl mb-4"></div>

          <p className="text-pink-400 text-sm">DESIGN</p>
          <h3 className="text-lg md:text-xl font-bold mt-2">
            Modern UI/UX Design Masterclass
          </h3>

          <p className="text-yellow-400 mt-2">$120</p>

          <button className="mt-4 bg-pink-500 px-4 py-2 rounded-lg">
            Unlock
          </button>
        </div>

        {/* Card 3 */}
        <div className="w-full bg-[#0d1325] rounded-2xl p-5">
          <div className="h-36 bg-blue-900 rounded-xl mb-4"></div>

          <p className="text-green-400 text-sm">DATA SCIENCE</p>
          <h3 className="text-lg md:text-xl font-bold mt-2">
            Machine Learning & Data Strategy
          </h3>

          <p className="text-yellow-400 mt-2">$145</p>

          <button className="mt-4 bg-green-500 px-4 py-2 rounded-lg">
            Unlock
          </button>
        </div>

      </div>
    </section>
  );
}

export default TrendingAcademy;