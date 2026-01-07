import React, { useState } from "react";
import { MdOutlineEmail } from "react-icons/md";
import { FaSquarePhone } from "react-icons/fa6";
import { HiOutlineLocationMarker } from "react-icons/hi";
import icon3 from "../../assets/icon3.png";
import { toast } from "react-toastify";
import LoadingSpinner from "../../Utils/LoadingSpinner";
import axios from "axios";


const backend = import.meta.env.VITE_BACKEND

const Section6 = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    agree: false,
  });

  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // Validate form inputs
  const validateForm = () => {
    toast.dismiss();

    if (formData.name.trim().length < 3) {
      toast.error("❌ Name must be at least 3 characters long.");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error("❌ Please enter a valid email address.");
      return false;
    }

    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(formData.phone)) {
      toast.error("❌ Phone number must be exactly 10 digits.");
      return false;
    }

    if (!formData.agree) {
      toast.error("❌ Please agree to the terms before submitting.");
      return false;
    }

    return true;
  };


  // Handle form submission
  const handleSubmit = async () => {
    toast.dismiss()
    if (!validateForm()) return;

    setLoading(true);

    try {
      const response = await axios.post(`${backend}/contact`, {
        email: formData.email,
        name: formData.name,
        phone: formData.phone,
      });

      toast.success("✅ Message sent successfully!");
      setFormData({ name: "", email: "", phone: "", agree: false });
    } catch (error) {
      toast.error("❌ Failed to send message. Please try again.");
      console.error("Error:", error);
    }
    setLoading(false);
  };

  return (
    <div id="contact" className="flex flex-col md:flex-row items-center md:items-start justify-center md:justify-between  py-16 px-6 md:px-16  bg-[#fff2f1]">
      {
        loading && <LoadingSpinner />
      }
      {/* Left Side - Contact Details */}
      <div className="md:w-1/2 w-full space-y-4">
        <div className="relative">
          <h2 className="lg:text-[31px] md:text-[21px]  text-[15px] font-semibold text-[#005e4f] ">Contact Us</h2>
          <div className="pl-2">
            <img src={icon3} alt="Icon absolute" />
          </div>
        </div>
        <div className="">
          <h1 className="lg:text-[47px] md:text-[32px] text-2xl font-bold text-[#000000]">
            Get in Touch with <span className="text-black relative">Krishna Computer
              <img src={icon3} alt="Icon " className="absolute right-0 -bottom-3" />
            </span> Center?
          </h1>
          <div className="pl-2">

          </div>
        </div>
        <p className="text-[#757095] lg:text-[21px]  text-[16px]">
          We’re here to help you achieve your dreams. Reach out to us for any queries or assistance.
        </p>

        <div className="space-y-6">
          {/* Email */}
          <div className="flex flex-col md:flex-row md:items-center text-gray-700 gap-2 md:gap-4">
            <span className="bg-[#ff4f08] w-10 h-10 rounded-full flex items-center justify-center shrink-0">
              <MdOutlineEmail size={24} className="text-white" />
            </span>
            <span className="text-base sm:text-lg md:text-xl font-bold text-black">
              E-mail:
            </span>
            <a
              href="mailto:krishnacomputercenter24@gmail.com"
              className="text-gray-500 text-sm sm:text-base md:text-lg"
            >
              krishnacomputercenter24@gmail.com
            </a>
          </div>

          {/* Phone */}
          <div className="flex flex-col md:flex-row md:items-center text-gray-700 gap-2 md:gap-4">
            <span className="bg-[#ff4f08] w-10 h-10 rounded-full flex items-center justify-center shrink-0">
              <FaSquarePhone size={24} className="text-white" />
            </span>
            <span className="text-base sm:text-lg md:text-xl  font-bold text-black">
              Phone Number:
            </span>
            <span className="text-gray-500 text-sm sm:text-base md:text-lg">
              9310339827 & 9310278867
            </span>
          </div>

          {/* Address */}
          <div className="flex flex-col md:flex-row md:items-center text-gray-700 gap-2 md:gap-4">
            <span className="bg-[#ff4f08] w-10 h-10 rounded-full flex items-center justify-center shrink-0">
              <HiOutlineLocationMarker size={24} className="text-white" />
            </span>
            <span className="text-base sm:text-lg md:text-xl font-bold text-black">
              Address:
            </span>
            <span className="text-gray-500 text-sm sm:text-base md:text-lg">
              Bhagirath Plaza, Village, Surajpur - Kasna Rd, near Balaji Book Shop, Kasna Village, 
              Greater Noida, Uttar Pradesh 201312
            </span>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="md:w-[45%] mx-auto bg-[#ffe8e2] rounded-2xl shadow-lg mt-6 md:mt-0">
        <form className="space-y-4 p-8 w-[95%] mx-auto" onSubmit={handleSubmit}>
          <label className="text-[24px] text-[#000000] py-2 font-bold">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your name"
            className="w-full px-4 py-2 bg-white rounded-md outline-none"
          />

          <label className="text-[24px] text-[#000000] py-2 font-bold">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your email address"
            className="w-full px-4 py-2 bg-white rounded-md outline-none"
          />

          <label className="text-[24px] text-[#000000] py-2 font-bold">Phone</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Your phone number"
            className="w-full px-4 py-2 bg-white rounded-md outline-none"
          />

          <div className="flex items-start">
            <input
              type="checkbox"
              name="agree"
              checked={formData.agree}
              onChange={handleChange}
              className="mt-2 w-6 h-6"
            />
            <p className="text-[21px] text-[#6B6B6C] ml-2">
              I authorize to reach out to me with updates and notifications via Email, SMS, WhatsApp, and RCS.
            </p>
          </div>
        </form>
        <div className="bg-[#f9dad2] py-6 md:px-16 px-6 w-full rounded-b-2xl">
          <button
            className="w-full text-white py-2 rounded-md bg-[#005e4f] transition"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? "Sending..." : "Submit Now"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Section6;
