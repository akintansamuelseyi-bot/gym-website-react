import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";

const Imgsection = () => {
  return (
    <div className="w-full">
      <div className="max-w-7xl mx-auto my-5 px-4 sm:px-6 md:px-8 py-10 md:flex md:gap-2 gap-6 items-center justify-center">
        <div className="mb-4 overflow-hidden">
          <img
            src={img1}
            alt=""
            className="h-125 w-70 object-cover object-[92%_50%] transition duration-300 ease-in-out hover:scale-105 "
          />
        </div>
        <div className="mb-4 overflow-hidden">
          <img
            src={img2}
            alt=""
            className="h-125 w-70 object-cover object-[90%_50%] transition duration-500 ease-in-out hover:scale-105"
          />
        </div>
        <div className="mb-4 overflow-hidden">
          <img
            src={img3}
            alt=""
            className="h-125 w-70 object-cover object-[92%_50%] transition duration-500 ease-in-out hover:scale-105"
          />
        </div>
        <div className="overflow-hidden">
          <img
            src={img4}
            alt=""
            className="h-125 w-70 object-cover object-[50%_50%] transition duration-500 ease-in-out hover:scale-105"
          />
        </div>
      </div>
    </div>
  );
};

export default Imgsection;
