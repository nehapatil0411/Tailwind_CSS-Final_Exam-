import React from "react";

export default function Services() {
  return (
    <section className="w-full py-20 bg-white text-gray-900" id="services">
      <div className="max-w-6xl mx-auto px-6 lg:px-0">
       
        <h2 className="text-4xl font-bold mb-6">What I do?</h2>

        <p className="text-lg text-gray-600 leading-relaxed mb-8 max-w-2xl">
          I specialize in designing user experiences, crafting engaging interfaces, and building robust web
          applications that deliver value and usability. My approach combines creativity and technical expertise to
          deliver solutions that are visually appealing and functional.
        </p>

        

      
        <button className="bg-purple-600 text-white px-6 py-3 rounded-md shadow-md hover:bg-purple-700 transition">
          Say Hello!
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
         
          <div className="p-6 bg-gray-100 rounded-xl shadow-sm h6over:shadow-md transition">
            <h3 className="text-xl font-semibold mb-2">User Experience (UX)</h3>
            <p className="text-gray-600">
              I design intuitive and enjoyable experiences by understanding user needs, conducting research, and
              creating wireframes and prototypes that enhance usability.
            </p>
          </div>

       
          <div className="p-6 bg-gray-100 rounded-xl shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-2">User Interface (UI)</h3>
            <p className="text-gray-600">
              I craft visually appealing and consistent interfaces, focusing on layout, color, and typography to
              ensure a seamless user journey.
            </p>
          </div>

          <div className="p-6 bg-gray-100 rounded-xl shadow-sm hover:shadow-md transition md:col-span-2">
            <h3 className="text-xl font-semibold mb-2">Web Development</h3>
            <p className="text-gray-600">
              I build responsive and high‑performance web applications using modern technologies, ensuring
              accessibility, scalability, and maintainability.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}




















