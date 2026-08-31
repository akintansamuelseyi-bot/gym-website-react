import img3 from "../assets/img3.jpg";

const About = () => {
  return (
    <div className="w-full bg-blue-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 md:py-10 py-5">
        <div className="md:flex md:gap-6 ">
          <div>
            <img src={img3} alt="" className=" cover md:h-50 w-full" />
          </div>
          <div className="py-1">
            <h1 className="md:text-[54px] font-bold leading-7 text-[20px] md:mb-6 my-3">
              How to start running today
            </h1>
            <p className="text-[16x] md:mb-3 mb-5">
              Images from{" "}
              <span className="text-bold italic text-yellow-400">Freepik</span>
            </p>
          </div>
        </div>
        <div>
          <div className="md:flex gap-5 md:mt-6">
            <p className="md:text-[20px] text-[18px] md:leading-12 leading-6 mb-5">
              Ut enim ad minim veniam, quis nostrud{" "}
              <br className="hidden md:block" /> exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur. Excepteur sint occaecat cupidatat non proident.
            </p>
            <div className="  bg-gray-200 md:p-8 p-4">
              <p className="font-semibold md:text-[20px] leading-5">
                Nec feugiat nisl pretium fusce id. Justo laoreet sit amet cursus{" "}
                sit amet. Porta non pulvinar neque laoreet suspendisse interdum
                consectetur libero.{" "}
              </p>
              <ul className="mt-3 ">
                <li className="text-[18px]">Lorem ipsum dolor sit amet</li>
                <li className="text-[18px]">Excepteur sint occaecat</li>
                <li>Ut enim ad minim veniam</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
