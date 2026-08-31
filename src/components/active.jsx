import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";
import img2 from "../assets/img2.jpg";
import img1 from "../assets/img1.jpg";

const Active = () => {
  return (
    <div className="w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-15">
        <div className="md:flex flex-col-1 gap-5 ">
          <div className="grid md:grid-cols-2 grid-cols-1 gap-4">
            <img
              src={img3}
              alt=""
              className="object-cover w-57.5 h-54.5 object-[100%_90%]"
            />
            <img src={img4} alt="" className="object-cover w-57.5 h-54.5 " />
            <img
              src={img2}
              alt=""
              className="object-cover  w-57.5 h-54.5 object-[100%_90%]"
            />
            <img
              src={img1}
              alt=""
              className="object-cover w-57.5 h-54.5 object-[100%_90%]"
            />
            <p>
              Images from <span className="font-bold">Freepik</span>
            </p>
          </div>
          <div>
            <h1 className="md:text-[48px] p-4">
              Get active wherever you want{" "}
            </h1>
            <h2 className="p-4 font-bold">01. ON-SITE-CLASSES</h2>
            <p className="p-4">
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>

            <h2 className="p-4 font-bold">02. SOLO WORKOUT</h2>
            <p className="p-4">
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>

            <h2 className="p-4 font-bold">03. ONLINE</h2>
            <p className="p-4">
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Active;
