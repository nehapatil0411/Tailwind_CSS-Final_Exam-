import React from "react";
import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaFacebookF, FaDribbble, FaInstagram, FaLinkedinIn, FaBehance } from "react-icons/fa";

const ContactSection = () => {
  return (
    <div className="w-full px-4 md:px-24 py-20 bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Let’s discuss your Project
          </h2>

          <p className="text-gray-500 max-w-md mb-10">
            I'm available for freelance work. Drop me a line if you have a project
            you think I'd be a good fit for.
          </p>

          <div className="flex items-start gap-4 mb-6">
            <div className="text-purple-600 bg-purple-100 p-3 rounded-lg text-xl">
              <FaMapMarkerAlt />
            </div>
            <div>
              <p className="text-sm text-gray-500">Address:</p>
              <p className="font-semibold">New Mexico, 31134</p>
            </div>
          </div>

         
          <div className="flex items-start gap-4 mb-6">
            <div className="text-purple-600 bg-purple-100 p-3 rounded-lg text-xl">
              <FaEnvelope />
            </div>
            <div>
              <p className="text-sm text-gray-500">My Email:</p>
              <p className="font-semibold">mymail@mail.com</p>
            </div>
          </div>

        
          <div className="flex items-start gap-4 mb-6">
            <div className="text-purple-600 bg-purple-100 p-3 rounded-lg text-xl">
              <FaPhone />
            </div>
            <div>
              <p className="text-sm text-gray-500">Call Me Now:</p>
              <p className="font-semibold">00-123 00000</p>
            </div>
          </div>

          
          <div className="flex gap-5 text-purple-600 text-xl mt-6">
            <FaFacebookF className="cursor-pointer hover:text-purple-800" />
            <FaDribbble className="cursor-pointer hover:text-purple-800" />
            <FaInstagram className="cursor-pointer hover:text-purple-800" />
            <FaLinkedinIn className="cursor-pointer hover:text-purple-800" />
            <FaBehance className="cursor-pointer hover:text-purple-800" />
          </div>
        </div>


        <div>
          <p className="text-gray-500 mb-6">
            I'm always open to discussing product design work or partnership opportunities.
          </p>

          <form className="space-y-6">

            <input
              type="text"
              placeholder="Name*"
              className="w-full border-b border-gray-300 focus:border-purple-600 outline-none py-2"
            />

            <input
              type="email"
              placeholder="Email*"
              className="w-full border-b border-gray-300 focus:border-purple-600 outline-none py-2"
            />

            <input
              type="text"
              placeholder="Location*"
              className="w-full border-b border-gray-300 focus:border-purple-600 outline-none py-2"
            />

         
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="Budget*"
                className="w-full border-b border-gray-300 focus:border-purple-600 outline-none py-2"
              />
              <input
                type="text"
                placeholder="Subject*"
                className="w-full border-b border-gray-300 focus:border-purple-600 outline-none py-2"
              />
            </div>

            <textarea
              placeholder="Message*"
              rows="3"
              className="w-full border-b border-gray-300 focus:border-purple-600 outline-none py-2"
            ></textarea>

            <button
              type="submit"
              className="bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition flex items-center gap-2"
            >
              Submit
              <span className="text-lg">➤</span>
            </button>

          </form>
        </div>

      </div>
    </div>
  );
};

export default ContactSection;
