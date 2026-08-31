import React from "react";

const Join = () => {
  return (
    <div className="bg-pink-400 w-full h-75 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 md:py-10  py-15 justify-center  ">
        <h5 className="font-bold text-white md:text-[20px] text-[20px]  ">
          LUXURY SPORT CLUB
        </h5>
        <h2 className="md:text-[48px] font-bold text-[18px] md:my-10 my-5 text-white leading-6 md:uppercase">
          Clubs & Events Membership
        </h2>
        <button className="md:px-8 md:py-4 py-2 px-4 text-[14px] font-bold hover:bg-amber-100/60  bg-yellow-600 rounded-2xl">
          {" "}
          JOIN NOW
        </button>
      </div>
    </div>
  );
};

export default Join;
