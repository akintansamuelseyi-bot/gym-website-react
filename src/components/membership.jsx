import React from "react";
import bgImage from "../assets/younggirl.jpg";

const Membership = () => {
  return (
    <div
      className="bg-cover bg-center md:h-[120vh] w-full h-[60vh]"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 md:py-40 py-10 items-left">
        <h1 className="font-bold md:text-[60px] text-[30px] leading-8 md:leading-16 text-white md:py-8 py-5">
          Memberships as <br className="hidden md:block" /> low{" "}
          <br className="md:hidden  " /> as{" "}
          <span className="text-yellow-500 ">$9.99</span>
          /month
        </h1>
        <p className="text-white md:mb-6 mb-6 md:leading-7 md:text-[18.2px] text-[13px]">
          We are all about community, inclusiveness, spreading the love (and{" "}
          <br className="hidden md:block" /> ENERGY), affordable classes with
          professional teachers, classes in <br className="md:block hidden" />
          English, a traditional yoga style for mind-body balance{" "}
        </p>
        <p className="text-white md:mb-7 mb-4 md:text-[14px] text-[12px]">
          Images from <span className="font-bold italic">Freepik</span>
        </p>
        <button className="md:px-8 md:py-4 py-2 px-4 text-[14px] font-bold hover:bg-blue-400  bg-yellow-500 rounded-2xl">
          {" "}
          Join Now
        </button>
      </div>
    </div>
  );
};

export default Membership;
