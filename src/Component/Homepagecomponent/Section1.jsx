import React from "react";
import icon3 from "../../assets/icon3.png"
import icon4 from "../../assets/icon4.png"
import icon5 from '../../assets/icon5.png'
import icon6 from '../../assets/icon6.png'
import icon7 from '../../assets/icon7.png'
const features = [
  {
    title: "Personalized Learning",
    description: "One-on-one attention to help you master concept at your own pace.",
    icon: icon4,
  },
  {
    title: "Expert Faculty",
    description: "Learn from IITians, Doctors, and top educators with years of experience.",
    icon: icon5,
  },
  {
    title: "Interactive Sessions",
    description: "Learn through dynamic classes with digital tools and real-time problem-solving.",
    icon: icon6,
  },
  {
    title: "Affordable Education",
    description: "Top-notch coaching for CBSE, JEE, and NEET at a price that fits your budget.",
    icon: icon7,
  },
  {
    title: "Weekly Extra Classes",
    description: "Weekly support to help students improve and understand better.In Interactive session replace with the Interactive live learning",
    icon: icon7,
  },
  {
  title: "Doubt Session",
  description: "Dedicated doubt-clearing sessions to help students resolve their queries and strengthen their understanding of concepts.",
  icon: icon7,
},
];

const Section1 = () => {
  return (
    <div className="md:py-16 py-4 pt-6 md:pt-10 px-2 bg-[#fff2f1]    ">

      <div className=" flex flex-col   items-center justify-center gap-2">
        <h2 className="md:text-[31px]  text-xl font-semibold text-[#005e4f] ">Why Chose Us</h2>
        <img src={icon3} />
       </div>

<div className=" text-center md:w-[74.5%] w-full mx-auto px-[3.5px]">
<h1 className="lg:text-[60px]  md:text-4xl text-2xl font-bold text-[#000000] mt-2  ">
          <span className="text-[#ff4b03]">Unlock</span> Your True Potential with
  </h1>
  <span className="text-[#005e4f] lg:text-[58px]  md:text-4xl text-2xl font-bold pt-1 text-center">Krishna Computer Center</span>

</div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 px-4 md:px-16 pt-6">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-[#ffe8e2] hover:bg-[#fec0aa] border-3 hover:border-[#fe8150] p-4 rounded-xl shadow-xl border-gray-200 hover:shadow-xl transition-all">
            <div className="">
            <img src={feature.icon} className="text-3xl py-2 w-12 h-12 bg-[#005e4f] rounded-lg px-2 "/>
          </div>
            <h3 className="md:text-[28px] text-[18px]  py-2  font-semibold text-gray-900">{feature.title}</h3>
            <p className="text-gray-600 mt-2">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Section1;
