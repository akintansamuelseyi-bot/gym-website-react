import React from "react";

const Aboutpage = () => {
  return (
    <div className="w-full bg-yellow-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-10  ">
        <h2 className="md:text-[48px] text-[24px] text-white font-bold md:mb-4 mb-2">
          About Us
        </h2>
        <p className="md:text-[18px] text-[14px] text-white md:mb-7 mb-4">
          Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
          nisi ut <br className="hidden md:block" /> aliquip ex ea commodo
          consequat. Duis aute irure dolor in reprehenderit in{" "}
          <br className="hidden md:block" /> voluptate velit esse cillum dolore
          eu fugiat nulla pariatur. Excepteur sint{" "}
          <br className="hidden md:block" /> occaecat cupidatat non proident.
        </p>
        <button className="  text-[14px] md:px-5 md:py-2 px-2 py-1 bg-purple-400 hover:bg-purple-800 font-bold rounded-2xl">
          VIEW MORE
        </button>
      </div>
    </div>
  );
};

export default Aboutpage;
