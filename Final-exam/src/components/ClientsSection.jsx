import React from "react";

const ClientsSection = () => {
  const logos = [
    "/linkedIn.png",
    "/amazon.png",
    "/medium.png",
    "/spotify.png",
    "/google.png",
    "dribble.png",
  ];

  return (
    <div className="w-full px-4 md:px-20 py-16 bg-white">
     
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Happy Clients</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          I've had the pleasure of working with amazing people and top
          companies, from startups to industry leaders.
        </p>
      </div>

      <div className="overflow-hidden py-6">
        <div className="slider gap-16">
          {[...logos, ...logos].map((src, i) => (
            <img
              key={i}
              src={src}
              className="w-24 opacity-80 hover:opacity-100 transition mx-8"
              alt="client logo"
            />
          ))}
        </div>
      </div>

  
    </div>
  );
};

export default ClientsSection;
