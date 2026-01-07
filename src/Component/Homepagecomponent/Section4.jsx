import React, { useState } from "react";
import { FaBook, FaVideo, FaPen, FaClipboard, FaBookOpen, FaRocketchat } from "react-icons/fa";
import image from "../../assets/image2.svg";
import { Link } from 'react-router-dom';
import icon3 from "../../assets/icon3.png"
const Section4 = () => {

  return (
    <div id="resources" className="bg-[#fff2f1] py-6 px-6 md:px-16 flex flex-col md:flex-row  items-center md:gap-8 gap-4">
      {/* Left Side - Image */}
      <div className=" w-full md:w-1/2">
        <img
          src={image}
          className=""
        />
        {/* <div className="absolute top-0 right-0 w-16 h-16 bg-orange-500 rounded-full border-4 border-white"></div> */}
      </div>

      {/* Right Side - Content */}
      <div className="w-full md:w-1/2">
        <h2 className="text-[#005e4f] font-semibold lg:text-[31px] md:text-[21px] text-[15px]">Resources</h2>
        <img src={icon3} />
        <h1 className="text-[15px] lg:text-[58px] md:text-[3xl] font-bold mt-2 md:pt-4">
          <span className="text-[#ff4f08]">Free</span> Resources - Your Key to <span className="text-[#005e4f] ">Success!</span>
        </h1>
        <div className="md:w-[40%] mx-auto">
          <img src={icon3} className="" />
        </div>
        <p className="text-gray-700 md:mt-4 md:text-[21px] text-[14px] py-2 md:w-[80%] w-full">
          To provide free resources and tools to attract and engage students.
        </p>

        {/* Resource List */}
        <div className="grid grid-cols-2  md:gap-6  gap-2 md:mt-4 py-2">
          <div className=''>
            {/* Study Material Header */}
            <div
              className="flex items-center gap-3 cursor-pointer"
              onClick={() => setShowSubjects(!showSubjects)}
            >
              <div className="bg-[#005e4f] p-2 rounded-lg">
                <FaBook size={20} className="text-white" />
              </div>
              <Link to="/study">

                <p className="text-gray-900 font-medium lg:text-[32px] md:text-[21px] text-[15px]">Study Material</p>

              </Link>
            </div>




          </div>

          <div className="flex items-center gap-3">
            <div className="bg-[#005e4f] p-2 rounded-lg">
              <FaVideo size={20} className="text-white " />
            </div>
            <p className="text-gray-900 font-medium lg:text-[32px] md:text-[21px] text-[15px]">Video Lectures</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-[#005e4f] p-2 rounded-lg">
              <FaPen size={20} className="text-white " />
            </div>
            <Link to='/blog' className="text-gray-900 font-medium  lg:text-[32px] md:text-[21px] text-[15px]">Blog</Link>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-[#005e4f] p-2 rounded-lg">
              <FaClipboard size={20} className="text-white  " />
            </div>
            <p className="text-gray-900 font-medium lg:text-[32px] md:text-[21px] text-[15px]">Mock Tests</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-[#005e4f] p-2 rounded-lg">
              <FaBookOpen size={20} className="text-white  " />
            </div>
            <p className="text-gray-900 font-medium lg:text-[32px] md:text-[21px] text-[15px]">DPPs</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-[#005e4f] p-2 rounded-lg">
              <FaRocketchat size={20} className="text-white  " />
            </div>
            <p className="text-gray-900 font-medium lg:text-[32px] md:text-[21px] text-[15px]">Doubt Support</p>
          </div>
        </div>

        {/* Download Button */}
        <button className="mt-6 px-4 py-2 bg-[#ff4f08] text-white text-lg rounded-3xl font-medium hover:bg-[#ff4f08] transition flex items-center gap-2">
          Download Now &darr;
        </button>
      </div>
    </div>
  );
};

export default Section4;
