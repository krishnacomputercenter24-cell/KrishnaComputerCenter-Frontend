import React from 'react';
import logo from '../assets/logo.png';
import { Link } from "react-router-dom";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { TiSocialTwitter } from "react-icons/ti";
import { SiInstagram } from "react-icons/si";
import bg from '../assets/bg.png'

function Footer() {
  return (
    <footer className="bg-[#005E4F] relative text-white pt-10 px-4 lg:px-20 py-10 radio-canada-big overflow-hidden">
      <div className="w-full flex flex-col gap-4 md:gap-0 md:flex-row md:justify-between py-4">

        {/* Left Section */}
        <div className="md:w-[40%] lg:w-[50%] w-full px-4 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <div>
              <Link to='/'>
                <img src={logo} alt="Logo" className="h-10 md:h-10 lg:h-20" />
              </Link>
            </div>
            <div>
              <h1 className='text-[#F24822] font-bold text-base md:text-lg lg:text-4xl xl:text-5xl'>Krishna Computer Center</h1>
              
            </div>
          </div>
          <p className='text-[#FFFFFF99] text-xs md:text-sm lg:text-base font-semibold'>
            “We’ll get back to you within 24 hours. Thank you<br /> for reaching out to Krishna Computer Center”
          </p>
          <div className="flex gap-4 items-center md:gap-6">
            <a
              href="https://www.facebook.com/profile.php?id=61575309669122"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center rounded-full cursor-pointer"
            >
              <FaFacebookF
                size={25}
                className="md:hover:text-[#F24822] duration-300 ease-in-out transition-all"
              />
            </a>


            <a
              href="https://x.com/vridheeclasses"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center rounded-full cursor-pointer"
            >
              <TiSocialTwitter
                size={35}
                className="md:hover:text-[#F24822] duration-300 ease-in-out transition-all"
              />
            </a>

            <a
              href="https://www.instagram.com/vri.dheeclasses/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center rounded-full cursor-pointer"
            >
              <SiInstagram
                size={25}
                className="md:hover:text-[#F24822] duration-300 ease-in-out transition-all"
              />
            </a>


          </div>

        </div>
        {/*Right Section*/}
        <div className="w-full relative z-10  md:w-[60%] lg:w-[50%] xl:w-[45%]  grid  grid-cols-2 gap-6 py-4">
          <div>
            <h3 className="text-lg text-[#F24822] font-bold">Home</h3>
            <ul className="mt-2 flex flex-col gap-2 text-[#F8EAE9] font-semibold xl:text-lg">
              <Link className="cursor-pointer hover:text-[#F24822] duration-300 ease-in-out transition-all">Pricing </Link>
              <a
                href="/#contact"
                className="cursor-pointer hover:text-[#F24822] duration-300 ease-in-out transition-all"
              >
                Contact
              </a>
              <Link to='/blog' className="cursor-pointer hover:text-[#F24822] duration-300 ease-in-out transition-all">Gallery</Link>
            </ul>
          </div>

          {/* Others */}
          {/* <div className="relative z-10">
            <h3 className="text-lg  text-[#F24822] font-bold">Resources</h3>
            <ul className="mt-2 flex flex-col space-y-1 text-[#F8EAE9] font-semibold xl:text-lg">
              <Link className="cursor-pointer hover:text-[#F24822] duration-300 ease-in-out transition-all">
                E-book
              </Link>
              <Link className="cursor-pointer hover:text-[#F24822] duration-300 ease-in-out transition-all">Recordings</Link>
              <Link className="cursor-pointer hover:text-[#F24822] duration-300 ease-in-out transition-all">Youtube</Link>

            </ul>
          </div> */}

          {/* Contact */}
          <div className="relative z-10">
            <h3 className="text-lg text-[#F24822] font-bold">Extra Links</h3>
            <ul className="mt-2 flex flex-col space-y-1 text-[#F8EAE9] font-semibold xl:text-lg">
              <Link className="cursor-pointer hover:text-[#F24822] duration-300 ease-in-out transition-all">Custom Support</Link>
              <Link to='/term' className="cursor-pointer hover:text-[#F24822] duration-300 ease-in-out transition-all">Terms & Conditions</Link>
              <Link to='/privacy' className="cursor-pointer hover:text-[#F24822] duration-300 ease-in-out transition-all">Privacy Policy</Link>
            </ul>
          </div>
        </div>


      </div>

      <div className='flex flex-wrap gap-5 justify-center sm:justify-between px-4 pt-4 lg:pt-8 xl:pt-14'>
        <p className="text-[#FFFFFF99] text-xs md:text-sm lg:text-base xl:text-lg font-semibold">
          ©️2025 Krishna Computer Center, made with 💖 by GeekSparrows, all rights reserved
        </p>
        <div className="flex gap-6 lg:gap-20">
          <Link  to ='/term' className="text-[#FFFFFF99] text-xs md:text-sm lg:text-base md:hover:text-white xl:text-lg font-bold duration-300 ease-in-out transition-all relative z-10 cursor-pointer">
            Terms & Condition
          </Link>
          <Link to='/privacy' className="text-[#FFFFFF99] text-xs md:text-sm lg:text-base md:hover:text-white xl:text-lg font-bold duration-300 ease-in-out transition-all relative z-10 cursor-pointer">
            Privacy Policy
          </Link>
        </div>
      </div>
      <img src={bg} className='w-auto lg:h-[90%] bottom-0 right-0 absolute z-0' />
    </footer>
  );
}

export default Footer;
