import { GiWarAxe } from "react-icons/gi";

function TrustedSection() {
  return (
    <section className="bg-black text-white px-4 md:px-10 lg:px-20 py-10 md:py-16">

      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
          Trusted by <span className="text-purple-500">Learners.</span> Proven by{" "}
          <span className="text-yellow-400">Results.</span>
        </h2>

        <p className="text-gray-400 mt-4 text-sm md:text-base">
          From humble beginnings to a world-class platform — built on trust,
          ambition, and real outcomes.
        </p>
      </div>

      {/* Cards */}
      <div className="flex flex-col lg:flex-row gap-6">

        {/* Left Card */}
        <div className="w-full lg:w-1/2 bg-[#09112b] rounded-3xl border border-blue-900 p-5 md:p-8">
          <h3 className="text-lg md:text-xl font-bold mb-6 text-center">
            🗺 Quest Progression Map
          </h3>

          <div className="space-y-6">
            <div>
              <p className="text-purple-400 text-xs md:text-sm">2019 - STAGE 1</p>
              <h4 className="text-xl md:text-2xl font-bold">Our Beginning</h4>
              <p className="text-gray-400 text-sm md:text-base">
                Started our mission to revolutionize education.
              </p>
            </div>

            <div>
              <p className="text-cyan-400 text-xs md:text-sm">2021 - STAGE 2</p>
              <h4 className="text-xl md:text-2xl font-bold">Growing Together</h4>
              <p className="text-gray-400 text-sm md:text-base">
                Expanded with world-class instructors.
              </p>
            </div>

            <div>
              <p className="text-yellow-400 text-xs md:text-sm">2023 - STAGE 3</p>
              <h4 className="text-xl md:text-2xl font-bold">Impact at Scale</h4>
              <p className="text-gray-400 text-sm md:text-base">
                Reached millions of learners globally.
              </p>
            </div>

            <div>
              <p className="text-green-400 text-xs md:text-sm">TODAY - FINAL BOSS</p>
              <h4 className="text-xl md:text-2xl font-bold">The Mission Continues</h4>
              <p className="text-yellow-300 text-sm md:text-base">
                Your success is our success.
              </p>
            </div>
          </div>
        </div>

        {/* Right Card */}
        <div className="w-full lg:w-1/2 bg-[#09112b] rounded-3xl border border-blue-900 p-5 md:p-8">
          <h3 className="text-lg md:text-xl font-bold mb-8 text-center">
            🛡 Placement Victory Board
          </h3>

          <div className="flex justify-center mb-8">
            <div className="w-24 h-24 md:w-36 md:h-36 rounded-full border-[6px] md:border-[10px] border-yellow-400 flex items-center justify-center">
              <div className="text-center">
                <h2 className="text-2xl md:text-4xl font-bold text-yellow-400">
                  92%
                </h2>
                <p className="text-[10px] md:text-sm text-gray-400 text-center mt-2">
                  PLACEMENT RATE
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#111b3b] p-4 rounded-xl text-sm md:text-base">
              10K+ Students placed
            </div>
            <div className="bg-[#111b3b] p-4 rounded-xl text-sm md:text-base">
              650+ Hiring partners
            </div>
            <div className="bg-[#111b3b] p-4 rounded-xl text-sm md:text-base">
              9,200+ Jobs secured
            </div>
            <div className="bg-[#111b3b] p-4 rounded-xl text-sm md:text-base">
              92% Success ratio
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default TrustedSection;