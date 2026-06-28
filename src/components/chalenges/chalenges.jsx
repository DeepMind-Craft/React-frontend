function ActiveChallenges() {
  const challenges = [
    {
      title: "Global Design Hackathon",
      type: "DESIGN CHALLENGE",
      difficulty: "Medium",
      description:
        "Solve real-world UI/UX challenges, build your portfolio, and compete.",
      participants: 743,
      totalParticipants: 1200,
      progress: 62,
      xp: "+500 XP",
    },
    {
      title: "Machine Learning Sprint",
      type: "ML SPRINT",
      difficulty: "Hard",
      description:
        "Build predictive models in 48 hours with real datasets.",
      participants: 421,
      totalParticipants: 800,
      progress: 53,
      xp: "+750 XP",
    },
  ];

  return (
    <section className="bg-black text-white px-4 md:px-8 lg:px-20 py-10 md:py-16">
      
      {/* Heading */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-10">
        <div>
          <p className="text-purple-400 text-xs md:text-sm mb-2">
            LIMITED-TIME EVENTS
          </p>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold">
            ⚔ Active Quests & Challenges
          </h2>
        </div>

        <p className="text-cyan-400 cursor-pointer text-sm md:text-base">
          Explore All →
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {challenges.map((challenge, index) => (
          <div
            key={index}
            className="bg-[#081327] border border-blue-900 rounded-3xl p-4 md:p-6"
          >
            <p className="text-yellow-400 text-xs md:text-sm">
              ⭐⭐⭐⭐ {challenge.difficulty}
            </p>

            <p className="text-cyan-400 text-xs md:text-sm mt-2">
              {challenge.type}
            </p>

            <h3 className="text-xl md:text-2xl font-bold mt-3">
              {challenge.title}
            </h3>

            <p className="text-gray-400 mt-4 text-sm md:text-base">
              {challenge.description}
            </p>

            <p className="text-gray-500 text-xs md:text-sm mt-4">
              {challenge.participants} / {challenge.totalParticipants} participants
            </p>

            {/* Progress Bar */}
            <div className="w-full bg-gray-800 rounded-full h-2 mt-4">
              <div
                className="bg-cyan-400 h-2 rounded-full"
                style={{ width: `${challenge.progress}%` }}
              ></div>
            </div>

            {/* Footer */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mt-6">
              
              <div className="flex flex-wrap gap-2">
                <span className="bg-[#10203a] px-3 py-1 rounded-lg text-xs">
                  Badge
                </span>

                <span className="bg-[#10203a] px-3 py-1 rounded-lg text-xs">
                  Certificate
                </span>

                <span className="bg-[#10203a] px-3 py-1 rounded-lg text-xs text-green-400">
                  {challenge.xp}
                </span>
              </div>

              <button className="w-full md:w-auto px-6 py-3 bg-cyan-500 rounded-xl font-bold">
                Accept
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ActiveChallenges;