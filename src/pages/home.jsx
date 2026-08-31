import Membership from "../components/membership";
import Imgsection from "../components/imgsection";
import About from "../components/about";
import Services from "../components/services";
import Join from "../components/join";
import Classes from "../components/classes";
import Section7 from "../components/section-7";
import Section8 from "../components/section8";
import Section9 from "../components/section9";
import Section10 from "../components/section10";

const Home = () => {
  return (
    <>
      <div>
        <Membership />
        <Imgsection />
        <About />
        <Services />
        <Join />
        <Classes />
        <Section7 />
        <Section8 />
        <Section9 />
        <Section10 />
      </div>
    </>
  );
};

export default Home;
