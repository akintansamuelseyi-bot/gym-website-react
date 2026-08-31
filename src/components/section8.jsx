import skip from "../assets/skip.jpg";

const Section8 = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-10 md:py-16 ">
      <div className="flex flex-col-reverse md:flex-row items-center gap-8 md:gap-12">
        {/* Text */}
        <div className="flex-1 w-full">
          <h1 className="font-bold text-[30px] sm:text-[36px] md:text-[45px] leading-tight md:leading-[1.2] mb-6">
            Memberships as low as
            <span className="text-pink-400"> $9.99/month</span>
          </h1>

          <p className="text-[16px] sm:text-[17px] md:text-[18px] leading-7 mb-6">
            We are all about community, inclusiveness, spreading the love (and
            ENERGY), affordable classes with professional teachers, classes in
            English, a traditional yoga style for mind-body balance.
          </p>

          <p className="mb-6">
            Images from <span className="font-bold italic">Freepik</span>
          </p>

          <button className="px-6 py-3 md:px-8 md:py-4 text-sm font-bold bg-yellow-500 hover:bg-yellow-400 transition rounded-full">
            Join Now
          </button>
        </div>

        {/* Image */}
        <div className="flex-1 w-full">
          <img
            src={skip}
            alt="Yoga membership"
            className="w-full h-auto object-cover object-[80%_70%] rounded-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default Section8;
