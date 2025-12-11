import React from "react";
import { motion } from "framer-motion";
import about from "../assets/about.png";

export default function About() {
  return (
    <div className="bg-gray-100 py-20 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-center gap-12">

    
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white shadow-xl p-5 rounded-2xl w-full max-w-sm"
        >
          <img
            src={about}
            alt="profile"
            className="rounded-xl w-full h-72 md:h-96 object-cover"
          />

    
          <div className="mt-5 flex justify-center gap-6 text-purple-600 text-2xl">
            <i className="bx bxl-facebook"></i>
            <i className="bx bxl-instagram"></i>
            <i className="bx bxl-linkedin"></i>
            <i className="bx bxl-behance"></i>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-xl text-center md:text-left"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-snug">
            I am a Professional User <br /> Experience Designer
          </h1>

          <p className="text-gray-600 mt-4">
            I design and develop services for customers specializing in creating
            stylish, modern websites, web services, and online stores. My passion
            is to design digital user experiences.
          </p>

          <p className="text-gray-600 mt-4">
            I design and develop services for customers specializing in creating
            stylish, modern websites, web services.
          </p>

    
          <div className="flex flex-col md:flex-row items-center gap-4 mt-6">
            <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl shadow-md">
              My Projects
            </button>

            <button className="border border-gray-400 hover:bg-gray-100 px-6 py-3 rounded-xl shadow-sm flex items-center gap-2">
              <i className="bx bx-download"></i> Download CV
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
