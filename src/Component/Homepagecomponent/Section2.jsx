import React from "react";
import icon3 from "../../assets/icon3.png";
import right from "../../assets/right.jpg";
 import {Link} from 'react-router-dom';
const Section2 = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between bg-[#fff2f1]
                    px-6 sm:px-8 md:px-10 lg:px-16 xl:px-24 py-10 sm:py-12 md:py-16">
      {/* Left Content */}
      <div className="w-full md:w-1/2 mb-8 md:mb-0">
        <p className="text-[#005e4f] font-semibold text-lg sm:text-xl md:text-2xl lg:text-[31px]">
          Schedule on Time
        </p>
        <div className="pl-4 sm:pl-6 md:pl-6 my-4">
          <img src={icon3} alt="Icon" className="w-10 sm:w-14 md:w-16" />
        </div>
 
        <h2 className="font-bold leading-tight
                       text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[3.75rem]
                       lg:w-[93%] w-full">
          Personalized <span className="text-[#005e4f]">Professional</span>{" "}
          <span className="text-[#ff4f08]">Tutor</span>
        </h2>
 
        <p className="text-[#757095] mt-4 font-semibold
                      text-sm sm:text-base md:text-lg lg:text-[21px]
                      md:w-3/4 w-full pt-4">
          Our scheduling system allows for careful decision-making in terms of
          time and student suitability, with our tutors available in a variety
          of time slots entirely designed around each student’s individual pace.
        </p>
 
        <div className="pt-8">
          <Link to="/register">
          <button
            className="px-6 py-2 bg-[#005e4f] text-white rounded-3xl font-medium
                       text-base sm:text-lg md:text-xl lg:text-[22px]
                       hover:bg-green-800 transition duration-300"
          >
            Enroll Now &rarr;
          </button>
          </Link>
        </div>
      </div>
      {/* Right Side - Image */}
      <div className="w-full md:w-1/2 flex justify-center md:justify-end items-center">
        <img
              src={right}
              alt="Placeholder Image"
              className="w-full h-full object-cover rounded-2xl"
            />
        </div>
      
    </div>
  );
};
 
export default Section2;