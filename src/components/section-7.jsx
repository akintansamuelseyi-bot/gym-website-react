import bgImage from "../assets/toe.jpg";
import comma from "../assets/comma.png";

const Section7 = () => {
  return (
    <section
      className="md:h-[130vh] h-[75vh] w-full bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      <div className="min-h-screen flex md:items-center md:py-20">
        {/* Content */}
        <div className="w-full md:w-1/2 md:ml-auto px-6 sm:px-10 md:px-12 lg:px-16 py-8 md:py-16">
          {/* Quote */}
          <div className="flex justify-center mb-4">
            <img
              src={comma}
              alt="Quote"
              className="w-16 md:w-20 object-contain"
            />
          </div>

          {/* Text */}
          <p className="text-white text-lg sm:text-xl md:text-[18px] leading-relaxed text-center ">
            These voyages offer a proper break from the
            <br className="hidden md:block" />
            every-day, an opportunity to take an inner
            <br className="hidden md:block" />
            journey, one where peace of mind and calm
            <br className="hidden md:block" />
            hold sway. We will not seek to empty but to
            <br className="hidden md:block" />
            fill ourselves with the energy elements
            <br className="hidden md:block" />
            around us, and manifestations of the body,
            <br className="hidden md:block" />
            mind, emotions, and sensations.
          </p>

          {/* Image credit */}
          <p className="md:mt-8 mt-4 text-white text-center text-base md:text-xl">
            Image from <span className="font-bold">Freepik</span>
          </p>

          {/* Button */}
          <div className="flex justify-center  mt-4">
            <button className="bg-yellow-500 hover:bg-sky-300 md:px-8 px-4 md:py-4 py-2 font-bold rounded-2xl">
              READ MORE
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Section7;
