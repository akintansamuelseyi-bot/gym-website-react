import bgImage from "../assets/img4.jpg";

const Section9 = () => {
  return (
    <div
      className="md:h-[80vh] h-[50vh] w-full bg-cover bg-position-[70%_20%] bg-no-repeat "
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      <div className="px-4 sm:px-6 md:px-8 md:py-20  py-20 ">
        <h2 className="md:text-[48px] text-[22px] font-bold text-white mb-4">
          Benefits of sport training
        </h2>
        <button className="px-6 py-3 md:px-8 md:py-4 text-sm font-bold bg-yellow-500 hover:bg-yellow-400 transition rounded-full">
          READ MORE
        </button>
      </div>
    </div>
  );
};

export default Section9;
