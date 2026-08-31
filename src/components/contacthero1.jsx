import bgImage from "../assets/footimg.jpg";

const Contacthero1 = () => {
  return (
    <section
      className="w-full min-h-[60vh] md:min-h-[120vh] bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-10 md:py-20 text-white">
        <h1 className="text-[32px] sm:text-[40px] md:text-[48px] font-bold">
          Contact Us
        </h1>

        <p className="my-4 md:my-6 text-[15px] md:text-[16px] leading-7 max-w-3xl">
          Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
          nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
          reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
          pariatur. Excepteur sint occaecat cupidatat non proident.
          <br className="hidden md:block" />
          <span>
            Image from <span className="font-bold">Freepik</span>
          </span>
        </p>

        <button className="bg-purple-500 hover:bg-purple-300 transition duration-300 px-6 py-3 font-semibold rounded-2xl">
          View More
        </button>
      </div>
    </section>
  );
};

export default Contacthero1;
