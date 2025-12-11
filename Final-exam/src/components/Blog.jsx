import React from "react";
import blog1 from "../assets/blog1.jpg";
import blog2 from "../assets/blog2.jpg";
import blog3 from "../assets/blog3.jpg";
import blog4 from "../assets/blog4.jpg";

const blogs = [
  {
    id: 1,
    img: blog1,
    title: "Designing Engaging User Interfaces for Modern Apps",
    date: "22 Oct, 2020",
    comments: "246 Comments",
  },
  {
    id: 2,
    img: blog2,
    title: "Tips for Effective Dashboard Layouts and UX",
    date: "22 Oct, 2020",
    comments: "246 Comments",
  },
  {
    id: 3,
    img: blog3,
    title: "How to Visualize Data for Better Product Decisions",
    date: "22 Oct, 2020",
    comments: "246 Comments",
  },
  {
    id: 4,
    img: blog4,
    title: "Responsive Design: Adapting to All Devices",
    date: "22 Oct, 2020",
    comments: "246 Comments",
  },
];

const Blog = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">

       
        <h2 className="text-4xl sm:text-5xl font-bold text-center">Blog</h2>
        <p className="text-center text-gray-600 mt-3 max-w-2xl mx-auto">
          Check out my recent blog posts where I share insights on design,
          development, and the latest industry trends.
        </p>


        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-14 place-items-center">
          {blogs.map((item) => (
           <div key={item.id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition overflow-hidden w-full h-full flex flex-col">

           <img src={item.img} alt={item.title} className="w-full h-48 object-cover"/>

                <div className="p-5 flex-grow flex flex-col justify-between">


                <h3 className="text-lg font-medium mt-2 leading-tight">
                  {item.title.length > 45
                    ? item.title.substring(0, 45) + "..."
                    : item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Blog;
