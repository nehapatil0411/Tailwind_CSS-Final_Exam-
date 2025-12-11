import React, { useState, useEffect } from "react";

const testimonials = [
  {
    text: "From the initial consultation to the final delivery, every step was handled professionally. The end result was a product that not only met our needs but also impressed our stakeholders. Highly recommended!",
    name: "Esther Howard",
    role: "Managing Director, ABC Company",
  },
  {
    text: "Outstanding service and exceptional quality! The team exceeded my expectations and delivered precisely what I needed.",
    name: "Robert Fox",
    role: "CEO, TechVision",
  },
  {
    text: "A truly remarkable experience! The dedication and attention to detail were evident in every phase of the project.",
    name: "Jenny Wilson",
    role: "Founder, BrightMedia",
  },
];

const TestimonialSection = () => {
  const [index, setIndex] = useState(0);


  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full py-20 px-4 md:px-20 bg-white">
    
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold">Testimonial</h2>
        <p className="text-gray-600 max-w-xl mx-auto mt-4">
          Working with this team was a fantastic experience. Their attention to
          detail and commitment to quality exceeded our expectations.
        </p>
      </div>

      <div className="max-w-3xl mx-auto text-center mt-16">
        <p className="text-lg md:text-xl leading-relaxed text-gray-700 italic">
          “{testimonials[index].text}”
        </p>

        <div className="mt-10">
          <h3 className="text-xl font-semibold">{testimonials[index].name}</h3>
          <p className="text-gray-500 text-sm">{testimonials[index].role}</p>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-8">
          {testimonials.map((_, i) => (
            <div
              key={i}
              onClick={() => setIndex(i)}
              className={`w-3 h-3 rounded-full cursor-pointer transition-all
              ${index === i ? "bg-purple-600" : "bg-gray-300"}`}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TestimonialSection;
