import React from "react";
import homeImage from "../assets/homeImage.png";
import Section1 from "../Component/Homepagecomponent/Section1";
import Section2 from "../Component/Homepagecomponent/Section2";
import Section4 from "../Component/Homepagecomponent/Section4";
import Section5 from "../Component/Homepagecomponent/Section5";
import Section6 from "../Component/Homepagecomponent/Section6";
import Marquee from "react-fast-marquee";
import Popular from "../Component/Popular";
import { FiArrowUpRight } from "react-icons/fi";
import WhatsAppButton from "../Component/Whatsappbutton";
import { Link } from "react-router-dom";
import { useRef, useEffect } from "react";
import { useLocation } from "react-router-dom";
function Homepage() {
  const contactRef = useRef(null);
  const resourceRef = useRef(null);
  const popularRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    if (location.hash === "#contact" && contactRef.current) {
      contactRef.current.scrollIntoView({ behavior: "smooth" });
    }
    if (location.hash === "#resources" && resourceRef.current) {
      resourceRef.current.scrollIntoView({ behavior: "smooth" });
    }
    if (location.hash === "#popular" && popularRef.current) {
      popularRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [location]);

  return (
    <>
      <div className="bg-[#fff2f1] h-screen flex flex-col items-center p-6 font-family">
        <div className="w-full md:px-8  flex flex-col lg:flex-row items-center lg:items-start">
          <div className="lg:w-1/2 w-full text-center md:text-left">
            <h1 className="text-3xl lg:text-[80.5px] md:leading-22 md:text-[40px] font-bold text-gray-900 lg:mt-20 md:mt-8 mt-4">
              Your Journey to <span className="text-[#ff4b03]">Success</span>{" "}
              Starts
              <div className="flex flex-col md:flex-row  pb-6  items-center lg:gap-14  md:gap-8 gap-4">
                <div>
                  <span className="text-[#ff4b03] xl:text-[100px] lg:text-[70px] md:leading-24  md:text-[50px]  text-3xl font-bold">
                    Here!
                  </span>
                </div>
                {/* <div className=''>
                  <img src={icon} className=' md:w-[80px] w-[50px]' />
                </div> */}
              </div>
            </h1>

            <p className="text-[#373737] md:text-[24px] text-[16px] mt-2 md:w-[75%] w-full font-semibold ">
              Expert guidance, personalized learning, and top resources to help
              you succeed!
            </p>
            <div className=" flex flex-col  md:flex-row md:gap-16 gap-6 md:pt-12 ">
              <Link to="/register">
                <button className="cursor-pointer flex items-center justify-center gap-2 text-[#FFFFFF] md:text-[22px] text-[12px] px-4 py-2 rounded-3xl font-semibold bg-[#005e4f] transition">
                  Enroll Now <FiArrowUpRight />
                </button>
              </Link>
              {/* <button className="flex items-center  md:text-[25px] text-[18px] gap-2 text-gray-800 font-semibold">
                <span className=" bg-[#ff4b03] w-12 h-12 rounded-full flex items-center justify-center " ><SiYoutubemusic size={25} className='text-white   ' /></span>  How it works
              </button> */}
            </div>
          </div>

          <div className="pt-10 pl-20">
            <img
              src={homeImage}
              alt="Home Section Graphic"
              className="w-auto h-auto" />
          </div>
        </div>
      </div>
      <Marquee
        speed={50}
        gradient={false}
        pauseOnHover
        className="bg-[#005e4f] text-white py-4 font-semibold text-sm md:text-[32px]"
      >
        <span className="mx-6">♦ Basic Computer Course</span>
        <span className="mx-6">♦ Advance Excel</span>
        <span className="mx-6">♦ MS Word</span>
        <span className="mx-6">♦ MS PowerPoint</span>
        <span className="mx-6">♦ English typing</span>
        <span className="mx-6">♦ Hindi Typing</span>
      </Marquee>

      {/* <Announcement /> */}
      <div id="popular" ref={popularRef}>
        <Popular />
      </div>

      <Section2 />
      <Section1 />
      {/* <div id="resources" ref={resourceRef}>
        <Section4 />
      </div> */}

      <Section5 />
      <div id="contact" ref={contactRef}>
        <Section6 />
      </div>
      <WhatsAppButton />
    </>
  );
}

export default Homepage;
