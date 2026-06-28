import { GiWarAxe } from "react-icons/gi";
import { IoStar } from "react-icons/io5";

function Hero() {
  return (
    <section className="bg-black text-white px-4 md:px-10 lg:px-20 py-10 md:py-16 flex flex-col lg:flex-row justify-center lg:justify-between items-center lg:min-h-screen gap-8 md:gap-12">

      {/* Left */}
      <div className="w-full lg:w-[45%] text-center lg:text-left">
        <div className="inline-block px-4 py-2 rounded-full border border-purple-700 text-purple-400 text-xs mb-6">
          NEXT-GEN LMS PLATFORM
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
          Modern <span className="text-yellow-400">Learning</span> <br />
          Platform for <br />
          <span className="text-purple-400">Future Education</span>
        </h1>

        <p className="text-gray-400 mt-6 leading-7 md:leading-8 text-sm md:text-base">
          Don’t just study —
          <span className="text-white font-semibold"> level up.</span>
          Earn XP, climb the leaderboard, unlock achievements, and land your
          dream job. Every lesson is a quest. Every course is a boss fight.
        </p>

        <button className="mt-8 px-6 py-3 border border-yellow-500 rounded-xl hover:bg-blue-500/10">
          Watch Demo
        </button>
      </div>

      {/* Right */}
      <div className="w-full lg:w-[48%] flex flex-col items-center">
        <div className="grid grid-cols-2 md:grid-cols-4 bg-white rounded-2xl overflow-hidden text-black w-full">
          
          <div className="p-3 md:p-5 text-center border-r border-b md:border-b-0">
            <h3 className="text-orange-500 font-bold text-xl md:text-2xl">
              40K+
            </h3>
            <p className="text-[10px] md:text-xs">ACTIVE SCHOLARS</p>
          </div>

          <div className="p-3 md:p-5 text-center border-b md:border-b-0 md:border-r">
            <h3 className="text-orange-500 font-bold text-xl md:text-2xl flex justify-center items-center gap-1">
              4.9
              <IoStar className="text-lg" />
            </h3>
            <p className="text-[10px] md:text-xs">GLOBAL RATING</p>
          </div>

          <div className="p-3 md:p-5 text-center border-r">
            <h3 className="text-orange-500 font-bold text-xl md:text-2xl">
              500+
            </h3>
            <p className="text-[10px] md:text-xs">QUESTS AVAILABLE</p>
          </div>

          <div className="p-3 md:p-5 text-center">
            <h3 className="text-orange-500 font-bold text-xl md:text-2xl">
              92%
            </h3>
            <p className="text-[10px] md:text-xs">PLACEMENT RATE</p>
          </div>
        </div>

        <button className="mt-6 md:mt-12 px-6 md:px-10 py-3 md:py-4 bg-orange-500 rounded-2xl font-bold shadow-lg shadow-orange-500/40 hover:bg-orange-600 flex items-center gap-2">
          <GiWarAxe className="text-2xl md:text-4xl" />
          <span className="text-sm md:text-base">Begin Your Quest</span>
        </button>
      </div>
    </section>
  );
}

export default Hero;