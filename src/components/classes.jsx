import strech from "../assets/woman-stretch.jpg";

const Classes = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 md:py-10">
      <div className="md:flex-row gap-6 flex flex-col items-stretch  ">
        <div className=" flex-1 w-full">
          {" "}
          <img
            src={strech}
            alt=""
            className="object-cover w-full h-full min-h-107.5 rounded-2xl"
          />
        </div>
        {/* text */}
        <div className="flex-1 w-full ">
          {" "}
          <h2 className="text-[18px] font-bold p-3">01. ON-SITE CLASSES</h2>
          <p className="md:text-[16px]  text-gray-400 p-3">
            Ut enim ad minim veniam, quis nostrud exercitation ullamco{" "}
            <br className="hidden md:block" /> laboris nisi ut aliquip ex ea
            commodo consequat.
          </p>
          <h2 className="text-[18px] font-bold p-3">02. SOLO WORKOUT</h2>
          <p className="text-[16px] text-gray-400 p-3">
            Ut enim ad minim veniam, quis nostrud exercitation ullamco{" "}
            <br className="hidden md:block" />
            laboris nisi ut aliquip ex ea commodo consequat.
          </p>
          <h2 className="text-[18px] font-bold p-3">03. ONLINE</h2>
          <p className="text-[16px] text-gray-400 p-3 mb-4">
            Ut enim ad minim veniam, quis nostrud exercitation ullamco{" "}
            <br className="hidden md:block" /> laboris nisi ut aliquip ex ea
            commodo consequat.
          </p>
          <p className="p-4">
            Images from{" "}
            <span className="italics font-semibold"> Freepik </span>{" "}
          </p>
          <button className="bg-yellow-500 hover:bg-purple-300 ml-3 px-8 py-4 font-bold rounded-2xl">
            JOIN NOW
          </button>
        </div>
      </div>
    </div>
  );
};

export default Classes;
