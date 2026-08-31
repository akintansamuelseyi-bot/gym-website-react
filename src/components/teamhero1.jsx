import bgImage from "../assets/team-bg.jpg";

const Teamhero1 = () => {
  return (
    <div
      className="bg-cover bg-center md:h-[120vh] w-full h-[60vh]"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      {" "}
      <div className="px-4 sm:px-6 md:px-8 md:py-20 py-10 flex flex-col items-end text-right text-white">
        {" "}
        <h1 className="md:text-[48px] text-[24px] font-semibold ">Our Team</h1>
        <p className="md:my-6 my-3 md:text-[16px]">
          Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
          nisi ut <br className="md:block hidden" /> aliquip ex ea commodo
          consequat. Duis aute irure dolor in reprehenderit in{" "}
          <br className="md:block hidden" /> voluptate velit esse cillum dolore
          eu fugiat nulla pariatur. Excepteur sint{" "}
          <br className="md:block hidden" />
          occaecat cupidatat non proident. Image from{" "}
          <span className="font-bold">Freepik</span>
        </p>
        <button className="bg-purple-500 px-6 py-2 font-semibold rounded-2xl">
          View More
        </button>
      </div>
    </div>
  );
};

export default Teamhero1;
