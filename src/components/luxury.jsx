const Luxury = () => {
  return (
    <div className="w-full bg-purple-300/85">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-15">
        <h2 className="font-bold md:text-[24px] text-[15px] mb-3">
          LUXURY SPORT CLUB
        </h2>
        <h1 className="md:text-[48px] text-[20px]  font-bold mb-3 ">
          Clubs & Events Membership
        </h1>
        <p className="mb-6 text-[16px]">
          Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
          nisi ut aliquip ex ea commodo consequat.{" "}
          <br className="md:block hidden" /> Duis aute irure dolor in
          reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
          pariatur. Excepteur <br className="md:block hidden" /> sint occaecat
          cupidatat non proident.
        </p>
        <button className="px-6 py-2 bg-yellow-400 rounded-2xl hover:bg-purple-400 font-bold">
          JOIN NOW
        </button>
      </div>
    </div>
  );
};

export default Luxury;
