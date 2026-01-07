import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import logo from "../assets/logo.png";
import { FaBars, FaTimes } from "react-icons/fa";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="w-full h-[75.4px] flex items-center justify-between bg-[#fff2f1] px-4 md:px-6 pt-4">
        {/* Logo + Text */}
        <div className="w-auto h-full flex items-center gap-2">
          <NavLink to="/">
            <img src={logo} alt="Logo" className="min-w-12" />
          </NavLink>
          <div className="flex-shrink-0">
            <h1 className="text-[#ff4b03] text-base md:text-xl lg:text-2xl font-bold">Krishna Computer Center</h1>
            {/* <h3 className="text-[#868686] text-xs md:text-sm lg:text-base font-bold">
              Computer Courses
            </h3> */}
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex md:w-[80%]  gap-6 md:gap-4 justify-evenly items-center">
          <div className="w-full md:w-[80%] flex items-center justify-end gap-8 md:text-[23.2px] text-sm text-[#60958c] ">
            <a href='/' className="cursor-pointer hover:text-[#ff6b30] hover:border-t-2">Home</a>
            <Link to='/#popular' className="cursor-pointer hover:text-[#ff6b30]  hover:border-t-2"> Popular Courses</Link>
            {/* <Link to='/#resources'  className="cursor-pointer hover:text-[#ff6b30]  hover:border-t-2">Resources </Link> */}
            <Link to='/blog' className="cursor-pointer hover:text-[#ff6b30] hover:border-t-2">Gallery</Link>
            <Link to="/#contact"  className="cursor-pointer hover:text-[#ff6b30]  hover:border-t-2">Contact </Link>
          </div>

          {/* Enroll Now Button - Desktop Only */}
          <div className="hidden lg:flex gap-4">
            <Link
              to="/register"
              className="bg-[#005e4f] text-white px-4 py-1 md:py-1.5 lg:py-2 rounded-xl 
                         text-sm md:text-base lg:text-lg hover:bg-[#00463c] transition"
            >
              Enroll Now
            </Link>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex w-full justify-end">
          <button onClick={() => setMenuOpen(!menuOpen)} className="text-2xl">
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="absolute top-[90px] left-0 w-full bg-white shadow-md py-4 lg:hidden rounded-3xl z-[100]">
            <div className="flex flex-col items-center gap-4 text-lg">
              {[
                { path: "/", label: "Home" },
                { path: "/#popular", label: "Popular Courses" },
                { path: "/#resources", label: "Resources" },
                { path: "/blog", label: "Blogs" },
                { path: "/#contact", label: "Contact Us" },
                { path: "/blog", label: "Blog" },
              ].map((item) => (
                <a
                  key={item.path}
                  className="cursor-pointer text-gray-700 hover:text-black font-medium"
                  onClick={() => {
                    setMenuOpen(false);
                    document.getElementById(item.path)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {item.label}
                </a>
              ))}

              {/* Optional: Enroll Now for Mobile */}
              <Link
                to="/register"
                className="bg-[#005e4f] text-white px-4 py-1 rounded-xl text-sm hover:bg-[#00463c] transition"
              >
                Blogs
              </Link>
              <a
                onClick={() => {
                  setMenuOpen(false);
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="cursor-pointer text-gray-700"
              >
                Contact Us
              </a>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default Header;
