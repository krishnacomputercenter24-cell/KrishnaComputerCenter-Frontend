import React, { useState } from "react";
import { FaStar, FaStarHalfAlt } from "react-icons/fa";
import icon3 from "../../assets/icon3.png";
const testimonials = [
  {
    name: "Rohan Sharma",
    exam: "Basic Computer Course",
    review:
      "Krishna Computer Center changed my life! The faculty's guidance and the structured study plan helped me learn about computer.",
    rating: 4.5,
    location: "DTU",
  },
  {
    name: "Riya Singh",
    exam: "Advance Excel",
    review:
      "Joining Krishna Computer Center in Class 11th was my best decision! Exceptional teachers and top-notch study material helped me achieve my dream.",
    rating: 4.5,
    location: "NWS,Ghaziabad  ",
  },
  {
    name: "Ansh gupta",
    exam: "MS PowerPoint",
    review:
      "Krishna Computer Center's MS PowerPoint gave me a strong knowledge in Ms powerpoint. Supportive teachers and mock tests boosted my speed and accuracy!",
    rating: 4.5,
    location: "Narayana school ghaziabad",
  },
];

const Section5 = () => {
  return (
    <div className="bg-[#fff2f1] py-10 px-6 md:px-16 text-center">
      <h2 className="text-[#005e4f]  font-semibold md:text-[31px] text-[21px]">SUCCESS STORIES</h2>
       <div className="pl-6 flex justify-center items-center">
                <img src={icon3} alt="Icon" />
              </div>
      <h1 className=" lg:text-[58.38px] md:text-[35px]  text-2xl font-bold mt-2">
        What Our <span className="text-[#ff4f08]">Students</span> Say?
      </h1>

      {/* Testimonial Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 mt-10">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className={`p-6 rounded-lg shadow-md border-2 border-gray-200 hover:border-[#ff9d76] bg-[#FF895A1A] relative transition-all duration-700 ease-initial hover:bg-[#ffc2ab] hover:shadow-lg hover:scale-110 hover:gap-6`}
          >
            <div className="gap-6 pb-4" >
            {/* <div className="w-16 h-16 rounded-full bg-white"></div> */}
            <div className="">
            <h3 className="text-[#005e4f]  font-semibold text-lg">{testimonial.name}</h3>
            <p className="text-gray-600 text-sm">{testimonial.exam}</p>
            </div>
</div>
<hr className="w-full "/>
            {/* Review Text - Fully visible only when hovered */}
            <p className="text-gray-800 mt-4 line-clamp-4 hover:line-clamp-none transition-all duration-400 ease-in-out">
              "{testimonial.review}"
            </p>

            {/* Rating */}
            <div className="flex items-center justify-between">
            <div className="flex items-center  mt-4 text-orange-500">
              {[...Array(4)].map((_, i) => (
                <FaStar key={i} />
              ))}
              <FaStarHalfAlt />
              <span className="ml-2 text-gray-600">({testimonial.rating})</span>
             
            </div>
            {/* <div className="">
              <p className="text-gray-500 text-lg mt-2">{testimonial.location}</p>
              </div> */}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Section5;
