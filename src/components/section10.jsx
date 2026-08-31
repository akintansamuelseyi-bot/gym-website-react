import bgImage from "../assets/closeup.jpg";

const Section10 = () => {
  return (
    <div
      className="md:min-h-screen w-full bg-cover bg-position-[80%_0%] bg-no-repeat  "
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-6 md:py-20">
        <div className="md:flex flex-col md:items-start justify-center  max-w-xl">
          <h1 className="font-bold md:text-[48px] text-[24px] md:py-4 my-2 text-white">
            Join Us
          </h1>
          <p className="md:my-2 text-white md:text-[18px] my-4">
            Any questions or remarks? Just write us a message!
          </p>
          <div className="flex flex-col md:gap-1 gap-4">
            {" "}
            <input
              type="email"
              placeholder="Enter a valid email address"
              className="bg-white md:p-4 p-2 rounded-2xl md:my-4 outline-none"
            />
            <button
              className="bg-amber-400 hover:bg-yellow-600 px-8 py-4 my-2 rounded-2xl text-[14px] font-semibold text-white transition duration-300
 "
            >
              {" "}
              SUBMIT
            </button>{" "}
          </div>

          <p className=" text-white mt-8 text-base">
            Image from <span className="font-bold italic ">Freepik</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Section10;
