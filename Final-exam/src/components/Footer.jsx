import React from "react";
import { FaArrowUp } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#243142] text-white py-10 relative">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">

      
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-[#a83dff] rounded-full flex items-center justify-center text-xl font-bold">
            B
          </div>
          <h2 className="text-2xl font-semibold">Brooklyn</h2>
        </div>

        <ul className="flex flex-wrap justify-center gap-6 text-lg">
          <li className="cursor-pointer hover:text-[#a83dff]">Home</li>
          <li className="cursor-pointer hover:text-[#a83dff]">About</li>
          <li className="cursor-pointer hover:text-[#a83dff]">Process</li>
          <li className="cursor-pointer hover:text-[#a83dff]">Portfolio</li>
          <li className="cursor-pointer hover:text-[#a83dff]">Blog</li>
          <li className="cursor-pointer hover:text-[#a83dff]">Services</li>
          <li className="cursor-pointer hover:text-[#a83dff]">Contact</li>
        </ul>

      
        <p className="text-center md:text-right text-sm">
          Copyright © 2025 Picto.
        </p>
      </div>

      <div className="mt-6 text-center text-sm text-gray-300">
        Developed with <span className="text-pink-500 mx-1">❤</span> by{" "}
        <a
          href="#"
          className="text-blue-400 underline"
        >
          ThemeWagon
        </a>
      </div>


      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#a83dff] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition"
      >
        <FaArrowUp size={22} />
      </button>
    </footer>
  );
};

export default Footer;
