function XPRace() {
  const weeklyRace = [
    { name: "Arjun_S", xp: 2840 },
    { name: "Priya_K", xp: 2190 },
    { name: "Rahul_M", xp: 1890 },
    { name: "You", xp: 340 }
  ];

  const champions = [
    {
      rank: 1,
      name: "Arjun_S",
      course: "Data Science",
      quests: 23,
      tier: "Diamond",
      xp: 12840
    },
    {
      rank: 2,
      name: "Priya_K",
      course: "UI/UX Design",
      quests: 19,
      tier: "Platinum",
      xp: 11290
    }
  ];

  return (
    <section className="bg-black text-white px-4 md:px-8 lg:px-20 py-10 md:py-16 flex flex-col lg:flex-row gap-8">

      {/* Left Side */}
      <div className="w-full lg:w-[30%]">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">⚡ XP Race</h2>

        <div className="bg-[#081327] rounded-2xl p-4 md:p-6 border border-blue-900">
          <h3 className="text-lg md:text-xl mb-6">Weekly XP Race</h3>

          {weeklyRace.map((player, index) => (
            <div key={index} className="mb-4">
              <div className="flex justify-between text-sm md:text-base gap-2">
                <span className="truncate">{player.name}</span>
                <span>{player.xp} XP</span>
              </div>

              <div className="w-full bg-gray-700 h-2 rounded mt-2">
                <div
                  className="bg-orange-400 h-2 rounded"
                  style={{ width: `${(player.xp / 3000) * 100}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Side */}
      <div className="w-full lg:w-[70%]">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">
          🏆 Hall of Champions
        </h2>

        <div className="space-y-4">
          {champions.map((champ) => (
            <div
              key={champ.rank}
              className="bg-[#081327] border border-blue-900 rounded-2xl p-4 md:p-5 flex flex-col sm:flex-row justify-between sm:items-center gap-4"
            >
              <div>
                <h3 className="text-lg md:text-xl font-bold">
                  #{champ.rank} {champ.name}
                </h3>

                <p className="text-gray-400 text-sm md:text-base">
                  {champ.course} • {champ.quests} Quests
                </p>
              </div>

              <div className="sm:text-right">
                <p className="text-yellow-400 text-sm md:text-base">
                  {champ.tier}
                </p>
                <p className="font-bold text-sm md:text-base">
                  {champ.xp} XP
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default XPRace;  