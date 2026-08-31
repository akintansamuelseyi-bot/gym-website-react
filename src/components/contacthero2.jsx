import bgImage from "../assets/img4.jpg";

const about = [
  {
    id: 1,
    name: "CHAT TO US",
    ptag: "Our friendly team is here to help. hi@ourcompany.com",
    color: "bg-yellow-500",
    textColor: "text-white",
  },
  {
    id: 2,
    name: "OFFICE",
    ptag: `Come say hello at our office HQ.

121 Rock Street, 21 Avenue,
New York, NY 92103-9000`,
    color: "bg-purple-500",
    textColor: "text-white",
  },
  {
    id: 3,
    name: "PHONE",
    ptag: `Mon-Fri from 8am to 5am.

+1 (555) 000-000`,
    color: "bg-white",
    textColor: "text-gray-800",
  },
];

const Contacthero2 = () => {
  return (
    <section className="w-full bg-gray-100">
      {/* HERO */}
      <div
        className="h-[50vh] md:h-[80vh] w-full bg-cover bg-position-[70%_20%] bg-no-repeat"
        style={{
          backgroundImage: `url(${bgImage})`,
        }}
      >
        <div className="h-full px-4 sm:px-6 md:px-8 flex justify-center items-center">
          <h2 className="text-[28px] md:text-[48px] font-bold text-white text-center">
            Benefits of sport training
          </h2>
        </div>
      </div>

      {/* CARDS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 -mt-10 md:-mt-16 relative z-10">
          {about.map((item) => (
            <div
              key={item.id}
              className={`${item.color} p-6 min-h-62.5 flex flex-col justify-between`}
            >
              <div>
                <h2
                  className={`${item.textColor} font-bold text-xl md:text-[22px] mb-5`}
                >
                  {item.name}
                </h2>

                <p
                  className={`${item.textColor} text-base md:text-[17px] leading-7 whitespace-pre-line`}
                >
                  {item.ptag}
                </p>
              </div>

              <button className="bg-gray-900 hover:bg-gray-700 text-white transition px-6 py-3 rounded-full font-bold w-fit mt-6">
                View More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contacthero2;
