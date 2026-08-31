import Aboutus from "../assets/aboutus.png";
import Services from "../assets/aboutus.png";
import Boxing from "../assets/boxing.png";
import Cardio from "../assets/cardio.png";
import Fitness from "../assets/fitness.png";
import Weightloss from "../assets/weight-loss.png";
import skip from "../assets/skip.jpg";

const train = [
  {
    id: 1,
    img: Aboutus,
    name: "ABOUT US",
  },
  {
    id: 2,
    img: Services,
    name: "SERVICES",
  },
  {
    id: 3,
    img: Boxing,
    name: "BOXING",
  },
  {
    id: 4,
    img: Cardio,
    name: "CARDIO",
  },
  {
    id: 5,
    img: Fitness,
    name: "FITNESS",
  },
  {
    id: 6,
    img: Weightloss,
    name: "WEIGHT LOSS",
  },
];

const Train = () => {
  return (
    <section className="w-full bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-10">
        <div className="flex flex-col md:flex-row gap-6 items-stretch">
          {/* TEXT SECTION */}
          <div className="flex-1 bg-white p-6 md:p-8">
            <h2 className="text-[32px] md:text-[48px] font-bold mb-3">
              Just Train
            </h2>

            <p className="text-gray-600 mb-8 text-base md:text-lg">
              Change Your Body, Change Your Mindset. Our gym has everything you
              need to get results.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {train.map((item) => (
                <div
                  key={item.id}
                  className="bg-gray-100 p-5 rounded-2xl w-full"
                >
                  <div className="p-3 flex flex-col items-center justify-center text-center">
                    <img
                      src={item.img}
                      alt={item.name}
                      className="w-14 h-14 object-contain mb-4 p-2 bg-purple-400 rounded-full"
                    />

                    <h3 className="font-bold text-lg">{item.name}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* IMAGE SECTION */}
          <div className="flex-1">
            <img
              src={skip}
              alt="Training"
              className="w-full h-full min-h-112.5 object-[10%_50%] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Train;
