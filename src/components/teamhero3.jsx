import coach1 from "../assets/jeffery.jpg";
import coach2 from "../assets/woman-stretch.jpg";
import coach3 from "../assets/jennie.jpg";
import coach4 from "../assets/alex.jpg";
import coach5 from "../assets/walter.jpg";
import coach6 from "../assets/mat.jpg";
import coach7 from "../assets/alex-green.jpg";
import coach8 from "../assets/mila.jpg";

import facebookimg from "../assets/facebook.svg";
import instagramimg from "../assets/instagram.svg";
import linkedinimg from "../assets/linkedin-logo.svg";

const coaches = [
  {
    id: 1,
    image: coach1,
    name: "JEFFERY",
    title: "Worldwide Partner",
    facebookimg: facebookimg,
    instagramimg: instagramimg,
    linkedinimg: linkedinimg,
  },
  {
    id: 2,
    image: coach2,
    name: "ANN RICHMOND",
    title: "Creative Leader",
    facebookimg: facebookimg,
    instagramimg: instagramimg,
    linkedinimg: linkedinimg,
  },
  {
    id: 3,
    image: coach3,
    name: "JENNIE ROBERTS",
    title: "Chairman",
    facebookimg: facebookimg,
    instagramimg: instagramimg,
    linkedinimg: linkedinimg,
  },
  {
    id: 4,
    image: coach4,
    name: "ALEX GREENFIELD",
    title: "Partner",
    facebookimg: facebookimg,
    instagramimg: instagramimg,
    linkedinimg: linkedinimg,
  },
  {
    id: 5,
    image: coach5,
    name: "WALTER LILLY",
    title: "Partner",
    facebookimg: facebookimg,
    instagramimg: instagramimg,
    linkedinimg: linkedinimg,
  },
  {
    id: 6,
    image: coach6,
    name: "MONICA POULIOT",
    title: "Associate Partner",
    facebookimg: facebookimg,
    instagramimg: instagramimg,
    linkedinimg: linkedinimg,
  },
  {
    id: 7,
    image: coach7,
    name: "ALEX GREEN",
    title: "Associate Partner",
    facebookimg: facebookimg,
    instagramimg: instagramimg,
    linkedinimg: linkedinimg,
  },
  {
    id: 8,
    image: coach8,
    name: "MILA PARKER",
    title: "Partner",
    facebookimg: facebookimg,
    instagramimg: instagramimg,
    linkedinimg: linkedinimg,
  },
];

const Teamhero3 = () => {
  return (
    <section className="w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 md:py-12">
        <div className="flex flex-col justify-center items-center text-center mb-10">
          <h1 className="text-[28px] md:text-[40px] font-bold mb-3">
            Team Coaches
          </h1>

          <p className="text-gray-500">
            Images from <span className="font-semibold">Freepik</span>
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {coaches.map((coach) => (
            <div
              key={coach.id}
              className="flex flex-col items-center text-center"
            >
              <img
                src={coach.image}
                alt={coach.name}
                className="w-32 h-32 md:w-36 md:h-36 rounded-full object-cover mb-4"
              />

              <h2 className="font-bold text-lg mb-1">{coach.name}</h2>

              <p className="text-gray-500 mb-4">{coach.title}</p>

              <div className="flex items-center gap-4">
                <img
                  src={coach.facebookimg}
                  alt="Facebook"
                  className="w-5 h-5"
                />

                <img
                  src={coach.instagramimg}
                  alt="Instagram"
                  className="w-5 h-5"
                />

                <img
                  src={coach.linkedinimg}
                  alt="LinkedIn"
                  className="w-5 h-5 "
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Teamhero3;
