function LearningArsenal() {
  const features = [
    {
      icon: "📚",
      title: "Online Courses",
      desc: "500+ expert-led courses, anytime, anywhere",
    },
    {
      icon: "📋",
      title: "Assignments",
      desc: "Auto-graded with AI feedback & plagiarism check",
    },
    {
      icon: "📝",
      title: "Exams",
      desc: "Secure proctored exams with instant AI results",
    },
    {
      icon: "🎥",
      title: "Live Classes",
      desc: "Real-time sessions with interactive instructors",
    },
    {
      icon: "📈",
      title: "Progress Tracking",
      desc: "XP curve, analytics, and goal setting",
    },
    {
      icon: "🏆",
      title: "Certificates",
      desc: "Blockchain-verified credentials",
    },
    {
      icon: "👁",
      title: "Attendance",
      desc: "Auto logging + streak tracking every session",
    },
    {
      icon: "🔔",
      title: "Notifications",
      desc: "Smart alerts for deadlines & rank changes",
    },
  ];

  return (
    <section className="bg-black text-white px-4 md:px-8 lg:px-20 py-10 md:py-16">

      {/* Heading */}
      <p className="text-purple-400 text-xs md:text-sm mb-3">
        ALL-IN-ONE ECOSYSTEM
      </p>

      <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-10">
        🛡 Your Learning Arsenal
      </h2>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-[#081327] border border-blue-900 rounded-2xl p-4 md:p-6 text-center hover:border-cyan-400 transition"
          >
            <div className="text-3xl md:text-4xl mb-4">{feature.icon}</div>

            <h3 className="text-lg md:text-xl font-semibold mb-3">
              {feature.title}
            </h3>

            <p className="text-gray-400 text-xs md:text-sm mb-4">
              {feature.desc}
            </p>

            <span className="text-green-400 text-xs md:text-sm bg-[#0f1e35] px-3 py-1 rounded-lg">
              ✓ Unlocked
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default LearningArsenal;