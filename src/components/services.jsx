import React from "react";
import bgImage from "../assets/img1.jpg";

import running from "../assets/running.png";
import boot from "../assets/boot.png";
import raisehand from "../assets/raisehand.png";
import dumbell from "../assets/dumbell.png";

const services = [
  {
    id: 1,
    name: "COMMUNITY",
    about:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore",
    image: running,
  },
  {
    id: 2,
    name: "WORKOUT",
    about:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore",
    image: boot,
  },
  {
    id: 3,
    name: "SUPPORT",
    about:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore",
    image: raisehand,
  },
  {
    id: 4,
    name: "RATINGS",
    about:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore",
    image: dumbell,
  },
];

const Services = () => {
  return (
    <div
      className="bg-cover bg-center md:w-full md:min-h-screen "
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 py-10 ">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 transition duration-500 ease-in-out hover:scale-105">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-amber-100/60 p-5 rounded-2xl w-full max-w-100  "
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-white text-[22px]">
                  {service.name}
                </h2>

                <img
                  src={service.image}
                  alt={service.name}
                  className="w-18 h-18 object-contain"
                />
              </div>

              <p className="mb-6 text-white">{service.about}</p>

              <button className="md:px-8 md:py-4 py-2 px-4 text-[14px] font-bold hover:bg-amber-100/60  bg-yellow-500 rounded-2xl">
                {" "}
                More
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
