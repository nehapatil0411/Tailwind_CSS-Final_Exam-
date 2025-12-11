import React from "react";
import profile from "../assets/profile.png";

export default function Home() {
  return (
    <div className="bg-white min-h-screen font-sans pt-20">

   
      <section className="max-w-7xl mx-auto px-6 pt-10 pb-20 grid md:grid-cols-2 gap-12 items-center">
        
      
        <div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Hello, I'm <br />
            <span className="text-black">Brooklyn Gilbert</span>
          </h1>

          <p className="text-gray-600 mt-4 text-lg">
            I'm a Freelance <span className="font-semibold">UI/UX Designer</span> and 
            <span className="font-semibold"> Developer</span> based in London, England.  
            I strive to build immersive and beautiful web applications through carefully 
            crafted code and user-centric design.
          </p>

          <button className="mt-6 px-6 py-3 bg-purple-600 text-white rounded-lg text-lg hover:bg-purple-700 transition">
            Say Hello!
          </button>
        </div>

    
        <div className="flex justify-center">
          <img
            src={profile}
            alt="profile"
            className="w-72 sm:w-96 md:w-[480px] lg:w-[560px] rounded-xl shadow-xl"
          />
        </div>
      </section>

      
      <section className="max-w-4xl mx-auto px-6 py-10 bg-gray-50 rounded-2xl shadow-md grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
        
        <div>
          <h2 className="text-4xl font-bold">15 Y.</h2>
          <p className="text-gray-600">Experience</p>
        </div>

        <div>
          <h2 className="text-4xl font-bold">250+</h2>
          <p className="text-gray-600">Projects Completed</p>
        </div>

        <div>
          <h2 className="text-4xl font-bold">58</h2>
          <p className="text-gray-600">Happy Clients</p>
        </div>

      </section>

    </div>
  );
}
