import img2 from "../assets/img2.jpg";

const Teamhero2 = () => {
  return (
    <div className="w-full ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-6 md:py-20">
        <div className="md:flex  ">
          <div className="flex-1 mb-6">
            <div className="bg-gray-100 md:py-20 py-10 px-4">
              <h2 className="md:text-[40px] text-[20px] font-bold">Jump</h2>
              <p className="font-semibold md:text-[20px] my-4">EVERY MORNING</p>
            </div>
            <div className="px-4 md:py-20 py-10 ">
              <h2 className="font-bold md:text-[30px] text-[20px]">
                FUTURE RUN CLUB
              </h2>
              <p className="md:leading-6 my-6">
                A 2 to 4 mile Central Park run followed by brunch! As always,
                all <br className="md:block hidden" />
                levels are welcomed, and the goal is to meet some new running{" "}
                <br className="md:block hidden" />
                buddies and have fun. Image from{" "}
                <span className="font-bold">FREEPIK</span>{" "}
              </p>
              <button className="bg-purple-500 px-6 py-2 font-semibold rounded-2xl">
                Join Now
              </button>
            </div>
          </div>

          <div className="flex-1">
            <img
              src={img2}
              alt=""
              className="object-cover min-h-150.25 w-117.5 object-[85%_90%]  "
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Teamhero2;
