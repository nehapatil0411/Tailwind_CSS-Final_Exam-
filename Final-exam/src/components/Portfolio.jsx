import React from "react";
import card1 from "../assets/card1.png";
import card2 from "../assets/card2.png";
import card3 from "../assets/card3.png";
import card4 from "../assets/card4.png";
import card5 from "../assets/card5.png";
import card6 from "../assets/card6.png";

const projects = [
  {
    id: 1,
    img: card1,
    title: "Product Admin Dashboard",
    category: "UI-UX DESIGN",
    desc: "Created a responsive dashboard layout that adapts smoothly across devices.",
  },
  {
    id: 2,
    img: card2,
    title: "E-Commerce Product UI",
    category: "UI-UX DESIGN",
    desc: "Designed interactive product cards with a clean and modern shopping experience.",
  },
  {
    id: 3,
    img: card3,
    title: "Portfolio Website",
    category: "UI-UX DESIGN",
    desc: "Crafted a personal portfolio with smooth animations and responsive layouts.",
  },


  {
    id: 4,
    img: card4,
    title: "Analytics Dashboard",
    category: "UI-UX DESIGN",
    desc: "Developed real-time analytics dashboards with modern visualization charts.",
  },
  {
    id: 5,
    img: card5,
    title: "Banking App UI",
    category: "APP DESIGN",
    desc: "Designed a secure and intuitive banking user interface for mobile devices.",
  },
  {
    id: 6,
    img: card6,
    title: "Task Management App",
    category: "WEB APP",
    desc: "Built an efficient task manager with focus on usability and simplicity.",
  },
];

const Portfolio = () => {
  return (
    <>

    
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">

          <h2 className="text-5xl font-bold text-center">Portfolio</h2>
          <p className="text-center text-gray-600 mt-3 max-w-2xl mx-auto">
            Here's a selection of my recent work, showcasing my skills in
            creating visually appealing user-centric interfaces.
          </p>

      
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 place-items-center">
            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
              >
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-60 object-cover"
                />

                <div className="p-5">
                  <p className="text-xs font-semibold text-gray-500 uppercase">
                    {project.category}
                  </p>

                  <h3 className="text-lg font-semibold mt-2">
                    {project.title}
                  </h3>

                  <p className="text-sm text-gray-600 mt-2">
                    {project.desc}
                  </p>

                  <button className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-md border border-gray-300 text-sm font-medium hover:bg-gray-100 transition">
                    Case Study →
                  </button>
                </div>
              </div>
            ))}
          </div>

          
          <div className="w-full flex justify-center mt-10 mb-16">
            <button className="px-6 py-3 bg-purple-600 text-white font-medium rounded-md shadow hover:bg-purple-700 transition">
              More Project
            </button>
          </div>

        </div>
      </section>

     
      <section className="bg-[#0e1225] py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">

          <h2 className="text-4xl sm:text-5xl font-bold text-white leading-snug">
            Do you have a Project Idea? <br />
            Let’s discuss your project!
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-base sm:text-lg">
            I am always open to discussing new projects and creative ideas.
            Let’s connect and build something amazing together.
          </p>

          <div className="mt-8">
            <button className="px-6 py-3 bg-purple-600 text-white font-semibold rounded-md hover:bg-purple-700 transition inline-flex items-center gap-2">
              Let’s work Together →
            </button>
          </div>

        </div>
      </section>

    </>
  );
};

export default Portfolio;
