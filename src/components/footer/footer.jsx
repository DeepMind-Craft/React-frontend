function Footer() {
  return (
    <footer className="bg-[#020b22] text-white px-4 md:px-8 lg:px-20 py-10 md:py-14 mt-20 border-t border-blue-900">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">

        {/* About */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-cyan-400 mb-4">
            COZMEK
          </h2>

          <p className="text-gray-400 leading-7 md:leading-8 text-sm">
            We are Cozmek Private Limited, a research and development firm
            specializing in Artificial Intelligence.
          </p>

          <p className="text-gray-400 leading-7 md:leading-8 text-sm mt-4">
            Our objective is to achieve worldwide prominence in AI-driven
            innovations via our AI Labs and Projects.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-sm font-bold mb-5 uppercase">Quick Link</h3>

          <ul className="space-y-3 text-gray-400 text-sm md:text-base">
            <li className="hover:text-cyan-400 cursor-pointer">Home</li>
            <li className="hover:text-cyan-400 cursor-pointer">About</li>
            <li className="hover:text-cyan-400 cursor-pointer">Instructors</li>
            <li className="hover:text-cyan-400 cursor-pointer">Courses</li>
          </ul>
        </div>

        {/* Courses */}
        <div>
          <h3 className="text-sm font-bold mb-5 uppercase">Courses</h3>

          <ul className="space-y-3 text-gray-400 text-sm md:text-base">
            <li>AI & Robotics For School Students</li>
            <li>Certified Cloud Computing</li>
            <li>Certified AI & Data Science</li>
            <li>Certified Cybersecurity Professional</li>
          </ul>
        </div>

        {/* Gallery */}
        
      </div>

      {/* Bottom */}
      <div className="border-t border-blue-900 mt-10 md:mt-12 pt-6 text-center text-gray-500 text-xs md:text-sm">
        © Copyright 2026 by Cozmek.
      </div>
    </footer>
  );
}

export default Footer;