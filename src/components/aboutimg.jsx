import pressup from "../assets/pressup.jpg";

const about = [
  {
    id: 1,
    name: "OUR MISSION",
    ptag: "Our Club promotes friendship through running",
  },
  {
    id: 2,
    name: "TRAINING",
    ptag: "Our trainers will keep you challenged and engaged",
  },
  {
    id: 3,
    name: "MEMBERSHIP",
    ptag: "$200/year (includes weekly workout and training shirt)",
  },
];

const Aboutimg = () => {
  return (
    <section className="w-full">
      {/* IMAGE */}
      <div className="w-full">
        <img
          src={pressup}
          alt="People running"
          className="w-full h-87.5 sm:h-112.5 md:h-137.5 object-cover"
        />
      </div>

      {/* CARDS */}
      <div className="max-w-7xl mx-auto mpx-4 sm:px-6 md:px-8 py-10 -mt-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 -mt-10 md:-mt-16 relative z-10">
          {about.map((item) => (
            <div
              key={item.id}
              className="bg-yellow-500 p-6 min-h-62.5 flex flex-col justify-between"
            >
              <div>
                <h2 className="font-bold text-white text-xl md:text-[22px] mb-5">
                  {item.name}
                </h2>

                <p className="text-white text-base md:text-[17px] leading-7">
                  {item.ptag}
                </p>
              </div>

              <button className="bg-white hover:bg-amber-200 transition px-6 py-3 rounded-full font-bold w-fit">
                View More
              </button>
            </div>
          ))}
        </div>
        <div className="flex justify-center py-8">
          {" "}
          <p>
            Image from <span className="font-bold ">Freepik </span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Aboutimg;
