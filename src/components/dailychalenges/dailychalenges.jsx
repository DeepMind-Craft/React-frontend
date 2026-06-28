import { useEffect, useState } from "react";

function DailyChallenge() {
  const [timeLeft, setTimeLeft] = useState(10800); // 3 hrs in seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const hrs = String(Math.floor(seconds / 3600)).padStart(2, "0");
    const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    const secs = String(seconds % 60).padStart(2, "0");

    return `${hrs}:${mins}:${secs}`;
  };

  return (
    <section className="px-4 md:px-10 lg:px-20 py-10 bg-black text-white">
      <div className="bg-[#081327] border border-blue-900 rounded-2xl px-4 md:px-8 py-6 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">

        {/* Left */}
        <div className="w-full lg:w-auto">
          <h2 className="text-xl md:text-2xl lg:text-3xl font-bold">
            🧩 Today's Daily Challenge
          </h2>

          <p className="text-gray-400 mt-2 text-sm md:text-base">
            Solve 3 Python algorithm problems and earn bonus XP + rare badge.
          </p>

          <div className="flex flex-wrap gap-3 mt-4">
            <span className="bg-[#111b3b] px-3 py-1 rounded-lg text-xs md:text-sm">
              +250 Bonus XP
            </span>

            <span className="bg-[#111b3b] px-3 py-1 rounded-lg text-xs md:text-sm">
              Rare Badge
            </span>

            <span className="bg-[#111b3b] px-3 py-1 rounded-lg text-xs md:text-sm">
              +2 Rank Points
            </span>
          </div>
        </div>

        {/* Right */}
        <div className="w-full lg:w-auto flex flex-col sm:flex-row items-start sm:items-center gap-4 md:gap-6">
          <div className="bg-[#111b3b] px-4 md:px-6 py-4 rounded-xl text-center border border-blue-700 w-full sm:w-auto">
            <p className="text-gray-400 text-xs md:text-sm">RESETS IN</p>
            <h2 className="text-red-500 text-2xl md:text-3xl font-bold">
              {formatTime(timeLeft)}
            </h2>
          </div>

          <button className="w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 font-bold text-sm md:text-base">
            Accept Challenge
          </button>
        </div>
      </div>
    </section>
  );
}

export default DailyChallenge;