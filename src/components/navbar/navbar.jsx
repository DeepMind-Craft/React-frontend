import React, { useState } from "react";
import { Link } from "react-router-dom";
import { HiAcademicCap, HiMenu, HiX } from "react-icons/hi";
import { GiSmallFire } from "react-icons/gi";
import { IoLogoGameControllerB } from "react-icons/io";
import { LuLaptopMinimalCheck } from "react-icons/lu";

const Navbar = () => {
  const [mode, setMode] = useState("gamified");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="overflow-x-hidden">
      <>
        <nav className="bg-[#040814] border-b border-slate-800 flex items-center justify-between px-3 sm:px-4 md:px-8 py-3 fixed top-0 left-0 w-full z-50 overflow-x-hidden">

          {/* Left */}
          <Link to="/" className="flex items-center gap-2 min-w-0">
            <HiAcademicCap className="text-2xl md:text-3xl text-cyan-400 shrink-0" />
            <span className="text-lg sm:text-xl md:text-2xl font-bold tracking-wider text-cyan-400 whitespace-nowrap">
              EDUFLOW
            </span>
          </Link>

          {/* Desktop Middle */}
          <div className="hidden lg:flex items-center gap-6">
            <Link to="/" className="text-white hover:text-cyan-400">Home</Link>
            <Link to="/courses" className="text-white hover:text-cyan-400">Courses</Link>
            <Link to="/mycourses" className="text-white hover:text-cyan-400">My Courses</Link>
            <Link to="/events" className="text-white hover:text-cyan-400">Events</Link>
            <Link to="/features" className="text-white hover:text-cyan-400">Features</Link>
            <Link to="/about" className="text-white hover:text-cyan-400">About</Link>
            <Link to="/contact" className="text-white hover:text-cyan-400">Contact</Link>
          </div>

          {/* Desktop Right */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="bg-[#241703] border border-[#5d3b09] px-4 py-1 rounded-full text-orange-400 text-xs flex items-center gap-2">
              <GiSmallFire />
              7-Day Streak
            </div>

            <button className="border border-cyan-500 text-cyan-400 px-6 py-2 rounded-lg">
              Login
            </button>

            <button className="bg-gradient-to-r from-purple-500 to-blue-400 px-6 py-2 rounded-lg text-white">
              Sign Up
            </button>

            <div className="bg-[#081327] border border-cyan-500 rounded-full p-1 flex items-center gap-1">
              <button
                onClick={() => setMode("gamified")}
                className={`px-3 py-2 rounded-full text-xs flex items-center gap-2 ${
                  mode === "gamified"
                    ? "bg-cyan-500 text-black"
                    : "text-gray-400"
                }`}
              >
                <IoLogoGameControllerB className="text-lg text-purple-500" />
                Game
              </button>

              <button
                onClick={() => alert("Professional Mode Coming Soon")}
                className="px-3 py-2 rounded-full text-xs text-gray-400 hover:text-white flex items-center gap-2"
              >
                <LuLaptopMinimalCheck className="text-lg text-cyan-400" />
                Pro
              </button>
            </div>
          </div>

          {/* Mobile Right */}
          <div className="lg:hidden flex items-center gap-2 shrink-0">
            <div className="bg-[#241703] border border-[#5d3b09] px-2 py-1 rounded-full text-orange-400 text-[10px] flex items-center gap-1">
              <GiSmallFire />
              7D
            </div>

            <div className="bg-[#081327] border border-cyan-500 rounded-full p-1 flex items-center gap-1">
              <button
                onClick={() => setMode("gamified")}
                className={`px-2 py-1 rounded-full text-[10px] flex items-center ${
                  mode === "gamified"
                    ? "bg-cyan-500 text-black"
                    : "text-gray-400"
                }`}
              >
                <IoLogoGameControllerB className="text-sm text-purple-500" />
              </button>

              <button
                onClick={() => alert("Professional Mode Coming Soon")}
                className="px-2 py-1 rounded-full text-gray-400 hover:text-white flex items-center"
              >
                <LuLaptopMinimalCheck className="text-sm text-cyan-400" />
              </button>
            </div>

            <button
              className="text-cyan-400 text-3xl"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <HiX /> : <HiMenu />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <div className="lg:hidden fixed top-[72px] left-0 right-0 w-full bg-[#040814] border-b border-slate-800 px-6 py-6 space-y-4 z-40 overflow-x-hidden">
            <Link to="/" className="block text-white">Home</Link>
            <Link to="/courses" className="block text-white">Courses</Link>
            <Link to="/mycourses" className="block text-white">My Courses</Link>
            <Link to="/events" className="block text-white">Events</Link>
            <Link to="/features" className="block text-white">Features</Link>
            <Link to="/about" className="block text-white">About</Link>
            <Link to="/contact" className="block text-white">Contact</Link>

            <button className="w-full border border-cyan-500 text-cyan-400 py-2 rounded-lg">
              Login
            </button>

            <button className="w-full bg-gradient-to-r from-purple-500 to-blue-400 py-2 rounded-lg text-white">
              Sign Up
            </button>
          </div>
        )}
      </>
    </div>
  );
};

export default Navbar;